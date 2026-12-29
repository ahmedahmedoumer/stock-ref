"use strict";
(self["webpackChunk"] = self["webpackChunk"] || []).push([["store_sale"],{

/***/ "./node_modules/@stripe/stripe-js/dist/stripe.esm.js"
/*!***********************************************************!*\
  !*** ./node_modules/@stripe/stripe-js/dist/stripe.esm.js ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   loadStripe: () => (/* binding */ loadStripe)
/* harmony export */ });
var V3_URL = 'https://js.stripe.com/v3';
var V3_URL_REGEX = /^https:\/\/js\.stripe\.com\/v3\/?(\?.*)?$/;
var EXISTING_SCRIPT_MESSAGE = 'loadStripe.setLoadParameters was called but an existing Stripe.js script already exists in the document; existing script parameters will be used';
var findScript = function findScript() {
  var scripts = document.querySelectorAll("script[src^=\"".concat(V3_URL, "\"]"));

  for (var i = 0; i < scripts.length; i++) {
    var script = scripts[i];

    if (!V3_URL_REGEX.test(script.src)) {
      continue;
    }

    return script;
  }

  return null;
};

var injectScript = function injectScript(params) {
  var queryString = params && !params.advancedFraudSignals ? '?advancedFraudSignals=false' : '';
  var script = document.createElement('script');
  script.src = "".concat(V3_URL).concat(queryString);
  var headOrBody = document.head || document.body;

  if (!headOrBody) {
    throw new Error('Expected document.body not to be null. Stripe.js requires a <body> element.');
  }

  headOrBody.appendChild(script);
  return script;
};

var registerWrapper = function registerWrapper(stripe, startTime) {
  if (!stripe || !stripe._registerWrapper) {
    return;
  }

  stripe._registerWrapper({
    name: 'stripe-js',
    version: "1.54.2",
    startTime: startTime
  });
};

var stripePromise = null;
var loadScript = function loadScript(params) {
  // Ensure that we only attempt to load Stripe.js at most once
  if (stripePromise !== null) {
    return stripePromise;
  }

  stripePromise = new Promise(function (resolve, reject) {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      // Resolve to null when imported server side. This makes the module
      // safe to import in an isomorphic code base.
      resolve(null);
      return;
    }

    if (window.Stripe && params) {
      console.warn(EXISTING_SCRIPT_MESSAGE);
    }

    if (window.Stripe) {
      resolve(window.Stripe);
      return;
    }

    try {
      var script = findScript();

      if (script && params) {
        console.warn(EXISTING_SCRIPT_MESSAGE);
      } else if (!script) {
        script = injectScript(params);
      }

      script.addEventListener('load', function () {
        if (window.Stripe) {
          resolve(window.Stripe);
        } else {
          reject(new Error('Stripe.js not available'));
        }
      });
      script.addEventListener('error', function () {
        reject(new Error('Failed to load Stripe.js'));
      });
    } catch (error) {
      reject(error);
      return;
    }
  });
  return stripePromise;
};
var initStripe = function initStripe(maybeStripe, args, startTime) {
  if (maybeStripe === null) {
    return null;
  }

  var stripe = maybeStripe.apply(undefined, args);
  registerWrapper(stripe, startTime);
  return stripe;
}; // eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types

// own script injection.

var stripePromise$1 = Promise.resolve().then(function () {
  return loadScript(null);
});
var loadCalled = false;
stripePromise$1["catch"](function (err) {
  if (!loadCalled) {
    console.warn(err);
  }
});
var loadStripe = function loadStripe() {
  for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
    args[_key] = arguments[_key];
  }

  loadCalled = true;
  var startTime = Date.now();
  return stripePromise$1.then(function (maybeStripe) {
    return initStripe(maybeStripe, args, startTime);
  });
};




/***/ },

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./resources/src/components/common/EthiopianDatePicker.vue?vue&type=script&lang=js"
/*!*********************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./resources/src/components/common/EthiopianDatePicker.vue?vue&type=script&lang=js ***!
  \*********************************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var kenat__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! kenat */ "./node_modules/kenat/src/index.js");
// Kenat default export is the class, and monthNames is a named export.
// We'll also re‑implement the simple "days in Ethiopian month" helper here
// instead of relying on Kenat internals so that the component is stable
// across Kenat versions.

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  name: 'EthiopianDatePicker',
  props: {
    /** v-model: Gregorian date in YYYY-MM-DD format */
    value: {
      type: String,
      "default": ''
    },
    placeholder: {
      type: String,
      "default": ''
    }
  },
  data: function data() {
    return {
      open: false,
      currentYear: null,
      currentMonth: null,
      selectedDate: null // { year, month, day }
    };
  },
  computed: {
    displayValue: function displayValue() {
      if (!this.selectedDate) return '';
      try {
        var g = (0,kenat__WEBPACK_IMPORTED_MODULE_0__.toGC)(this.selectedDate.year, this.selectedDate.month, this.selectedDate.day);
        var et = new kenat__WEBPACK_IMPORTED_MODULE_0__["default"]({
          year: this.selectedDate.year,
          month: this.selectedDate.month,
          day: this.selectedDate.day
        });
        // Amharic month name + day + year
        return et.format({
          lang: 'amharic',
          showWeekday: false,
          useGeez: false
        });
      } catch (e) {
        return '';
      }
    },
    dayNames: function dayNames() {
      // Ethiopian week starts Monday; keep short names
      return ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
    },
    monthDays: function monthDays() {
      if (!this.currentYear || !this.currentMonth) return [];
      var daysInMonth = this.currentMonth === 13 ? this.currentYear % 4 === 3 ? 6 : 5 : 30;

      // Calculate the weekday for the 1st of the month
      // Kenat weekday() returns 0=Sunday, 1=Monday, etc.
      // Ethiopian week starts Monday, so we need to adjust
      var firstDay = new kenat__WEBPACK_IMPORTED_MODULE_0__["default"]({
        year: this.currentYear,
        month: this.currentMonth,
        day: 1
      });
      var weekday = firstDay.weekday(); // 0=Sunday, 1=Monday, ..., 6=Saturday

      // Convert to Ethiopian week (Monday=0, Tuesday=1, ..., Sunday=6)
      // If weekday is 0 (Sunday), it becomes 6; otherwise subtract 1
      var ethiopianWeekday = weekday === 0 ? 6 : weekday - 1;

      // Create array with empty cells before the first day
      var result = [];
      for (var i = 0; i < ethiopianWeekday; i++) {
        result.push(null); // Empty cell for alignment
      }

      // Add the actual days
      for (var d = 1; d <= daysInMonth; d++) {
        result.push({
          key: "".concat(this.currentYear, "-").concat(this.currentMonth, "-").concat(d),
          year: this.currentYear,
          month: this.currentMonth,
          day: d
        });
      }
      return result;
    },
    currentMonthName: function currentMonthName() {
      if (!this.currentMonth) return '';
      var amharicMonths = kenat__WEBPACK_IMPORTED_MODULE_0__.monthNames && kenat__WEBPACK_IMPORTED_MODULE_0__.monthNames.amharic ? kenat__WEBPACK_IMPORTED_MODULE_0__.monthNames.amharic : [];
      return amharicMonths[this.currentMonth - 1] || '';
    }
  },
  watch: {
    value: {
      immediate: true,
      handler: function handler(newVal) {
        if (!newVal) {
          this.initToToday();
          return;
        }
        var parts = newVal.split('-');
        if (parts.length === 3) {
          var y = parseInt(parts[0], 10);
          var m = parseInt(parts[1], 10);
          var d = parseInt(parts[2], 10);
          if (!isNaN(y) && !isNaN(m) && !isNaN(d)) {
            var eth = (0,kenat__WEBPACK_IMPORTED_MODULE_0__.toEC)(y, m, d);
            this.selectedDate = eth;
            this.currentYear = eth.year;
            this.currentMonth = eth.month;
            return;
          }
        }
        this.initToToday();
      }
    }
  },
  methods: {
    initToToday: function initToToday() {
      var today = new Date();
      var eth = (0,kenat__WEBPACK_IMPORTED_MODULE_0__.toEC)(today.getFullYear(), today.getMonth() + 1, today.getDate());
      this.currentYear = eth.year;
      this.currentMonth = eth.month;
      this.selectedDate = null;
    },
    togglePopup: function togglePopup() {
      this.open = !this.open;
    },
    close: function close() {
      this.open = false;
    },
    prevMonth: function prevMonth() {
      if (!this.currentYear || !this.currentMonth) {
        this.initToToday();
        return;
      }
      // Ethiopian months are simple: 1‑13, each 30 days except month 13.
      var m = this.currentMonth - 1;
      var y = this.currentYear;
      if (m < 1) {
        m = 13;
        y -= 1;
      }
      this.currentMonth = m;
      this.currentYear = y;
    },
    nextMonth: function nextMonth() {
      if (!this.currentYear || !this.currentMonth) {
        this.initToToday();
        return;
      }
      var m = this.currentMonth + 1;
      var y = this.currentYear;
      if (m > 13) {
        m = 1;
        y += 1;
      }
      this.currentMonth = m;
      this.currentYear = y;
    },
    isSelected: function isSelected(day) {
      if (!this.selectedDate) return false;
      return this.selectedDate.year === day.year && this.selectedDate.month === day.month && this.selectedDate.day === day.day;
    },
    selectDay: function selectDay(day) {
      this.selectedDate = {
        year: day.year,
        month: day.month,
        day: day.day
      };
      // Convert to Gregorian and emit as YYYY-MM-DD
      // Format directly without using Date object to avoid timezone issues
      var g = (0,kenat__WEBPACK_IMPORTED_MODULE_0__.toGC)(this.selectedDate.year, this.selectedDate.month, this.selectedDate.day);
      // Format as YYYY-MM-DD directly without timezone conversion
      var year = String(g.year).padStart(4, '0');
      var month = String(g.month).padStart(2, '0');
      var dayStr = String(g.day).padStart(2, '0');
      var iso = "".concat(year, "-").concat(month, "-").concat(dayStr);
      this.$emit('input', iso);
      this.close();
    }
  }
});

/***/ },

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./resources/src/views/app/pages/sales/create_sale.vue?vue&type=script&lang=js"
/*!*****************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./resources/src/views/app/pages/sales/create_sale.vue?vue&type=script&lang=js ***!
  \*****************************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var vuex__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vuex */ "./node_modules/vuex/dist/vuex.esm.js");
/* harmony import */ var nprogress__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! nprogress */ "./node_modules/nprogress/nprogress.js");
/* harmony import */ var nprogress__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(nprogress__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _stripe_stripe_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @stripe/stripe-js */ "./node_modules/@stripe/stripe-js/dist/stripe.esm.js");
/* harmony import */ var _components_common_EthiopianDatePicker_vue__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../components/common/EthiopianDatePicker.vue */ "./resources/src/components/common/EthiopianDatePicker.vue");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regeneratorValues(e) { if (null != e) { var t = e["function" == typeof Symbol && Symbol.iterator || "@@iterator"], r = 0; if (t) return t.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) return { next: function next() { return e && r >= e.length && (e = void 0), { value: e && e[r++], done: !e }; } }; } throw new TypeError(_typeof(e) + " is not iterable"); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }




/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  metaInfo: {
    title: "Create Sale"
  },
  components: {
    EthiopianDatePicker: _components_common_EthiopianDatePicker_vue__WEBPACK_IMPORTED_MODULE_3__["default"]
  },
  data: function data() {
    return _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty({
      focused: false,
      timer: null,
      search_input: '',
      product_filter: [],
      stripe_key: '',
      stripe: {},
      cardElement: {},
      paymentProcessing: false,
      Submit_Processing_detail: false,
      isLoading: true,
      isBankAllowed: false,
      warehouses: [],
      clients: [],
      client: {},
      products: [],
      details: [],
      detail: {},
      sales: [],
      showPackageRecipe: false,
      payment: {
        status: "pending",
        Reglement: "Cash",
        amount: "",
        received_amount: "",
        bank_account_id: "",
        payslip_file: null
      },
      bankAccounts: [],
      sale: {
        id: "",
        date: new Date().toISOString().slice(0, 10),
        statut: "completed",
        notes: "",
        client_id: "",
        warehouse_id: "",
        tax_rate: 0,
        TaxNet: 0,
        shipping: 0,
        discount: 0
      }
    }, "timer", null), "total", 0), "GrandTotal", 0), "units", []), "product", {
      id: "",
      code: "",
      stock: "",
      quantity: 1,
      discount: "",
      DiscountNet: "",
      discount_Method: "",
      name: "",
      sale_unit_id: "",
      fix_stock: "",
      fix_price: "",
      unitSale: "",
      Net_price: "",
      Unit_price: "",
      Total_price: "",
      subtotal: "",
      product_id: "",
      detail_id: "",
      taxe: "",
      tax_percent: "",
      tax_method: "",
      product_variant_id: "",
      is_imei: "",
      imei_number: ""
    });
  },
  computed: _objectSpread(_objectSpread({}, (0,vuex__WEBPACK_IMPORTED_MODULE_0__.mapGetters)(["currentUser"])), {}, {
    paymentOptions: function paymentOptions() {
      var options = [{
        label: this.$t('Cash'),
        value: 'Cash'
      }];
      if (this.isBankAllowed) {
        options.push({
          label: this.$t('Bank_Transfer'),
          value: 'bank transfer'
        });
      }
      return options;
    }
  }),
  methods: {
    loadStripe_payment: function loadStripe_payment() {
      var _this = this;
      return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
        var elements;
        return _regenerator().w(function (_context) {
          while (1) switch (_context.n) {
            case 0:
              _context.n = 1;
              return (0,_stripe_stripe_js__WEBPACK_IMPORTED_MODULE_2__.loadStripe)("".concat(_this.stripe_key));
            case 1:
              _this.stripe = _context.v;
              elements = _this.stripe.elements();
              _this.cardElement = elements.create("card", {
                classes: {
                  base: "bg-gray-100 rounded border border-gray-300 focus:border-indigo-500 text-base outline-none text-gray-700 p-3 leading-8 transition-colors duration-200 ease-in-out"
                }
              });
              _this.cardElement.mount("#card-element");
            case 2:
              return _context.a(2);
          }
        }, _callee);
      }))();
    },
    handleFocus: function handleFocus() {
      this.focused = true;
    },
    handleBlur: function handleBlur() {
      this.focused = false;
    },
    //---------------------- Event Select Payment Method ------------------------------\\
    Selected_PaymentMethod: function Selected_PaymentMethod(value) {
      var _this2 = this;
      if (value == "credit card") {
        setTimeout(function () {
          _this2.loadStripe_payment();
        }, 500);
      }
    },
    //---------------------- Event Select Payment Status ------------------------------\\
    Selected_PaymentStatus: function Selected_PaymentStatus(value) {
      if (value == "paid") {
        var payment_amount = this.GrandTotal.toFixed(2);
        this.payment.amount = this.formatNumber(payment_amount, 2);
        this.payment.received_amount = this.formatNumber(payment_amount, 2);
      } else {
        this.payment.amount = 0;
        this.payment.received_amount = 0;
      }
    },
    //---------- keyup paid Amount
    Verified_paidAmount: function Verified_paidAmount() {
      if (isNaN(this.payment.amount)) {
        this.payment.amount = 0;
      } else if (this.payment.amount > this.payment.received_amount) {
        this.makeToast("warning", this.$t("Paying_amount_is_greater_than_Received_amount"), this.$t("Warning"));
        this.payment.amount = 0;
      } else if (this.payment.amount > this.GrandTotal) {
        this.makeToast("warning", this.$t("Paying_amount_is_greater_than_Grand_Total"), this.$t("Warning"));
        this.payment.amount = 0;
      }
    },
    //---------- keyup Received Amount
    Verified_Received_Amount: function Verified_Received_Amount() {
      if (isNaN(this.payment.received_amount)) {
        this.payment.received_amount = 0;
      }
    },
    //--- Submit Validate Create Sale
    Submit_Sale: function Submit_Sale() {
      var _this3 = this;
      this.$refs.create_sale.validate().then(function (success) {
        if (!success) {
          _this3.makeToast("danger", _this3.$t("Please_fill_the_form_correctly"), _this3.$t("Failed"));
        } else if (_this3.payment.amount > _this3.payment.received_amount) {
          _this3.makeToast("warning", _this3.$t("Paying_amount_is_greater_than_Received_amount"), _this3.$t("Warning"));
          _this3.payment.received_amount = 0;
        } else if (_this3.payment.amount > _this3.GrandTotal) {
          _this3.makeToast("warning", _this3.$t("Paying_amount_is_greater_than_Grand_Total"), _this3.$t("Warning"));
          _this3.payment.amount = 0;
        } else {
          _this3.Create_Sale();
        }
      });
    },
    //---Submit Validation Update Detail
    submit_Update_Detail: function submit_Update_Detail() {
      var _this4 = this;
      this.$refs.Update_Detail.validate().then(function (success) {
        if (!success) {
          return;
        } else {
          _this4.Update_Detail();
        }
      });
    },
    //---Validate State Fields
    getValidationState: function getValidationState(_ref2) {
      var dirty = _ref2.dirty,
        validated = _ref2.validated,
        _ref2$valid = _ref2.valid,
        valid = _ref2$valid === void 0 ? null : _ref2$valid;
      return dirty || validated ? valid : null;
    },
    //------ Toast
    makeToast: function makeToast(variant, msg, title) {
      this.$root.$bvToast.toast(msg, {
        title: title,
        variant: variant,
        solid: true
      });
    },
    //---------------------- get_units ------------------------------\\
    get_units: function get_units(value) {
      var _this5 = this;
      axios.get("get_units?id=" + value).then(function (_ref3) {
        var data = _ref3.data;
        return _this5.units = data;
      });
    },
    //------ Show Modal Update Detail Product
    Modal_Updat_Detail: function Modal_Updat_Detail(detail) {
      var _this6 = this;
      nprogress__WEBPACK_IMPORTED_MODULE_1___default().start();
      nprogress__WEBPACK_IMPORTED_MODULE_1___default().set(0.1);
      this.detail = {};
      this.get_units(detail.product_id);
      this.detail.detail_id = detail.detail_id;
      this.detail.sale_unit_id = detail.sale_unit_id;
      this.detail.name = detail.name;
      this.detail.Unit_price = detail.Unit_price;
      this.detail.fix_price = detail.fix_price;
      this.detail.fix_stock = detail.fix_stock;
      this.detail.stock = detail.stock;
      this.detail.tax_method = detail.tax_method;
      this.detail.discount_Method = detail.discount_Method;
      this.detail.discount = detail.discount;
      this.detail.quantity = detail.quantity;
      this.detail.tax_percent = detail.tax_percent;
      this.detail.is_imei = detail.is_imei;
      this.detail.imei_number = detail.imei_number;
      setTimeout(function () {
        nprogress__WEBPACK_IMPORTED_MODULE_1___default().done();
        _this6.$bvModal.show("form_Update_Detail");
      }, 1000);
    },
    //------ Submit Update Detail Product
    Update_Detail: function Update_Detail() {
      var _this7 = this;
      nprogress__WEBPACK_IMPORTED_MODULE_1___default().start();
      nprogress__WEBPACK_IMPORTED_MODULE_1___default().set(0.1);
      this.Submit_Processing_detail = true;
      for (var i = 0; i < this.details.length; i++) {
        if (this.details[i].detail_id === this.detail.detail_id) {
          // this.convert_unit();
          for (var k = 0; k < this.units.length; k++) {
            if (this.units[k].id == this.detail.sale_unit_id) {
              if (this.units[k].operator == '/') {
                this.details[i].stock = this.detail.fix_stock * this.units[k].operator_value;
                this.details[i].unitSale = this.units[k].ShortName;
              } else {
                this.details[i].stock = this.detail.fix_stock / this.units[k].operator_value;
                this.details[i].unitSale = this.units[k].ShortName;
              }
            }
          }
          if (this.details[i].stock < this.details[i].quantity) {
            this.details[i].quantity = this.details[i].stock;
          } else {
            this.details[i].quantity = 1;
          }
          this.details[i].Unit_price = this.detail.Unit_price;
          this.details[i].tax_percent = this.detail.tax_percent;
          this.details[i].tax_method = this.detail.tax_method;
          this.details[i].discount_Method = this.detail.discount_Method;
          this.details[i].discount = this.detail.discount;
          this.details[i].sale_unit_id = this.detail.sale_unit_id;
          this.details[i].imei_number = this.detail.imei_number;
          if (this.details[i].discount_Method == "2") {
            //Fixed
            this.details[i].DiscountNet = this.details[i].discount;
          } else {
            //Percentage %
            this.details[i].DiscountNet = parseFloat(this.details[i].Unit_price * this.details[i].discount / 100);
          }
          if (this.details[i].tax_method == "1") {
            //Exclusive
            this.details[i].Net_price = parseFloat(this.details[i].Unit_price - this.details[i].DiscountNet);
            this.details[i].taxe = parseFloat(this.details[i].tax_percent * (this.details[i].Unit_price - this.details[i].DiscountNet) / 100);
          } else {
            //Inclusive
            this.details[i].Net_price = parseFloat((this.details[i].Unit_price - this.details[i].DiscountNet) / (this.details[i].tax_percent / 100 + 1));
            this.details[i].taxe = parseFloat(this.details[i].Unit_price - this.details[i].Net_price - this.details[i].DiscountNet);
          }
          this.$forceUpdate();
        }
      }
      this.Calcul_Total();
      setTimeout(function () {
        nprogress__WEBPACK_IMPORTED_MODULE_1___default().done();
        _this7.Submit_Processing_detail = false;
        _this7.$bvModal.hide("form_Update_Detail");
      }, 1000);
    },
    // Search Products
    search: function search() {
      var _this8 = this;
      if (this.timer) {
        clearTimeout(this.timer);
        this.timer = null;
      }
      if (this.search_input.length < 1) {
        return this.product_filter = [];
      }
      if (this.sale.warehouse_id != "" && this.sale.warehouse_id != null) {
        this.timer = setTimeout(function () {
          var product_filter = _this8.products.filter(function (product) {
            return product.code === _this8.search_input || product.barcode.includes(_this8.search_input);
          });
          if (product_filter.length === 1) {
            _this8.SearchProduct(product_filter[0]);
          } else {
            _this8.product_filter = _this8.products.filter(function (product) {
              return product.name.toLowerCase().includes(_this8.search_input.toLowerCase()) || product.code.toLowerCase().includes(_this8.search_input.toLowerCase()) || product.barcode.toLowerCase().includes(_this8.search_input.toLowerCase());
            });
          }
        }, 800);
      } else {
        this.makeToast("warning", this.$t("SelectWarehouse"), this.$t("Warning"));
      }
    },
    //------------------------- get Result Value Search Product
    getResultValue: function getResultValue(result) {
      return result.code + " " + "(" + result.name + ")";
    },
    //------------------------- Submit Search Product
    SearchProduct: function SearchProduct(result) {
      this.product = {};
      if (this.details.length > 0 && this.details.some(function (detail) {
        return detail.code === result.code;
      })) {
        this.makeToast("warning", this.$t("AlreadyAdd"), this.$t("Warning"));
      } else {
        this.product.code = result.code;
        this.product.stock = result.qte_sale;
        this.product.fix_stock = result.qte;
        if (result.qte_sale < 1) {
          this.product.quantity = result.qte_sale;
        } else {
          this.product.quantity = 1;
        }
        this.product.product_variant_id = result.product_variant_id;
        this.Get_Product_Details(result.id);
      }
      this.search_input = '';
      this.$refs.product_autocomplete.value = "";
      this.product_filter = [];
    },
    //---------------------- Event Select Warehouse ------------------------------\\
    Selected_Warehouse: function Selected_Warehouse(value) {
      this.search_input = '';
      this.product_filter = [];
      this.Get_Products_By_Warehouse(value);
    },
    //------------------------------------ Get Products By Warehouse -------------------------\\
    Get_Products_By_Warehouse: function Get_Products_By_Warehouse(id) {
      var _this9 = this;
      // Start the progress bar.
      nprogress__WEBPACK_IMPORTED_MODULE_1___default().start();
      nprogress__WEBPACK_IMPORTED_MODULE_1___default().set(0.1);
      axios.get("get_Products_by_warehouse/" + id + "?stock=" + 1 + "&is_sale=" + 1).then(function (response) {
        _this9.products = response.data;
        nprogress__WEBPACK_IMPORTED_MODULE_1___default().done();
      })["catch"](function (error) {});
    },
    //----------------------------------------- Add Product to order list -------------------------\\
    add_product: function add_product() {
      if (this.details.length > 0) {
        this.Last_Detail_id();
      } else if (this.details.length === 0) {
        this.product.detail_id = 1;
      }
      this.details.push(this.product);
      if (this.product.is_imei) {
        this.Modal_Updat_Detail(this.product);
      }
    },
    //-----------------------------------Verified QTY ------------------------------\\
    Verified_Qty: function Verified_Qty(detail, id) {
      for (var i = 0; i < this.details.length; i++) {
        if (this.details[i].detail_id === id) {
          if (isNaN(detail.quantity)) {
            this.details[i].quantity = detail.stock;
          }
          if (detail.quantity > detail.stock) {
            this.makeToast("warning", this.$t("LowStock"), this.$t("Warning"));
            this.details[i].quantity = detail.stock;
          } else {
            this.details[i].quantity = detail.quantity;
          }
        }
      }
      this.$forceUpdate();
      this.Calcul_Total();
    },
    //-----------------------------------increment QTY ------------------------------\\
    increment: function increment(detail, id) {
      for (var i = 0; i < this.details.length; i++) {
        if (this.details[i].detail_id == id) {
          if (detail.quantity + 1 > detail.stock) {
            this.makeToast("warning", this.$t("LowStock"), this.$t("Warning"));
          } else {
            this.formatNumber(this.details[i].quantity++, 2);
          }
        }
      }
      this.$forceUpdate();
      this.Calcul_Total();
    },
    //-----------------------------------decrement QTY ------------------------------\\
    decrement: function decrement(detail, id) {
      for (var i = 0; i < this.details.length; i++) {
        if (this.details[i].detail_id == id) {
          if (detail.quantity - 1 > 0) {
            if (detail.quantity - 1 > detail.stock) {
              this.makeToast("warning", this.$t("LowStock"), this.$t("Warning"));
            } else {
              this.formatNumber(this.details[i].quantity--, 2);
            }
          }
        }
      }
      this.$forceUpdate();
      this.Calcul_Total();
    },
    //------------------------------Formetted Numbers -------------------------\\
    formatNumber: function formatNumber(number, dec) {
      var value = (typeof number === "string" ? number : number.toString()).split(".");
      if (dec <= 0) return value[0];
      var formated = value[1] || "";
      if (formated.length > dec) return "".concat(value[0], ".").concat(formated.substr(0, dec));
      while (formated.length < dec) formated += "0";
      return "".concat(value[0], ".").concat(formated);
    },
    //-----------------------------------------Calcul Total ------------------------------\\
    Calcul_Total: function Calcul_Total() {
      this.total = 0;
      for (var i = 0; i < this.details.length; i++) {
        var tax = this.details[i].taxe * this.details[i].quantity;
        // Calculate subtotal for all products (expanded products don't have individual discounts)
        if (this.details[i].is_expanded) {
          // Recalculate with current quantity (no discount on individual products)
          var unit_price = this.details[i].Unit_price;
          var qty = this.details[i].quantity;
          var tax_amount = tax;
          this.details[i].subtotal = parseFloat(unit_price * qty + tax_amount);
        } else {
          this.details[i].subtotal = parseFloat(this.details[i].quantity * this.details[i].Net_price + tax);
        }
        this.total = parseFloat(this.total + this.details[i].subtotal);
      }
      var total_without_discount = parseFloat(this.total - this.sale.discount);
      this.sale.TaxNet = parseFloat(total_without_discount * this.sale.tax_rate / 100);
      this.GrandTotal = parseFloat(total_without_discount + this.sale.TaxNet + this.sale.shipping);
      var grand_total = this.GrandTotal.toFixed(2);
      this.GrandTotal = parseFloat(grand_total);
      if (this.payment.status == 'paid') {
        this.payment.amount = this.formatNumber(this.GrandTotal, 2);
      }
    },
    //---------------------- Get Package Subtotal ------------------------------\\
    getPackageSubtotal: function getPackageSubtotal(package_id) {
      if (!package_id) return 0;
      var subtotal = 0;
      this.details.forEach(function (detail) {
        if (detail.is_expanded && detail.package_id === package_id) {
          subtotal += detail.subtotal || 0;
        }
      });
      return subtotal;
    },
    //-----------------------------------Delete Detail Product ------------------------------\\
    delete_Product_Detail: function delete_Product_Detail(id) {
      for (var i = 0; i < this.details.length; i++) {
        if (id === this.details[i].detail_id) {
          this.details.splice(i, 1);
          this.Calcul_Total();
        }
      }
    },
    //-----------------------------------verified Order List ------------------------------\\
    verifiedForm: function verifiedForm() {
      if (this.details.length <= 0) {
        this.makeToast("warning", this.$t("AddProductToList"), this.$t("Warning"));
        return false;
      } else {
        var count = 0;
        for (var i = 0; i < this.details.length; i++) {
          if (this.details[i].quantity == "" || this.details[i].quantity === 0) {
            count += 1;
          }
        }
        if (count > 0) {
          this.makeToast("warning", this.$t("AddQuantity"), this.$t("Warning"));
          return false;
        } else {
          return true;
        }
      }
    },
    //---------- keyup OrderTax
    keyup_OrderTax: function keyup_OrderTax() {
      if (isNaN(this.sale.tax_rate)) {
        this.sale.tax_rate = 0;
      } else if (this.sale.tax_rate == '') {
        this.sale.tax_rate = 0;
        this.Calcul_Total();
      } else {
        this.Calcul_Total();
      }
    },
    //---------- keyup Discount
    keyup_Discount: function keyup_Discount() {
      if (isNaN(this.sale.discount)) {
        this.sale.discount = 0;
      } else if (this.sale.discount == '') {
        this.sale.discount = 0;
        this.Calcul_Total();
      } else {
        this.Calcul_Total();
      }
    },
    //---------- keyup Shipping
    keyup_Shipping: function keyup_Shipping() {
      if (isNaN(this.sale.shipping)) {
        this.sale.shipping = 0;
      } else if (this.sale.shipping == '') {
        this.sale.shipping = 0;
        this.Calcul_Total();
      } else {
        this.Calcul_Total();
      }
    },
    processPayment: function processPayment() {
      var _this0 = this;
      return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
        var _yield$_this0$stripe$, token, error;
        return _regenerator().w(function (_context2) {
          while (1) switch (_context2.n) {
            case 0:
              _this0.paymentProcessing = true;
              _context2.n = 1;
              return _this0.stripe.createToken(_this0.cardElement);
            case 1:
              _yield$_this0$stripe$ = _context2.v;
              token = _yield$_this0$stripe$.token;
              error = _yield$_this0$stripe$.error;
              if (error) {
                _this0.paymentProcessing = false;
                nprogress__WEBPACK_IMPORTED_MODULE_1___default().done();
                _this0.makeToast("danger", _this0.$t("InvalidData"), _this0.$t("Failed"));
              } else {
                axios.post("sales", {
                  date: _this0.sale.date,
                  client_id: _this0.sale.client_id,
                  warehouse_id: _this0.sale.warehouse_id,
                  statut: _this0.sale.statut,
                  notes: _this0.sale.notes,
                  tax_rate: _this0.sale.tax_rate ? _this0.sale.tax_rate : 0,
                  TaxNet: _this0.sale.TaxNet ? _this0.sale.TaxNet : 0,
                  discount: _this0.sale.discount ? _this0.sale.discount : 0,
                  shipping: _this0.sale.shipping ? _this0.sale.shipping : 0,
                  GrandTotal: _this0.GrandTotal,
                  details: _this0.details,
                  payment: _this0.payment,
                  amount: parseFloat(_this0.payment.amount).toFixed(2),
                  received_amount: parseFloat(_this0.payment.received_amount).toFixed(2),
                  change: parseFloat(_this0.payment.received_amount - _this0.payment.amount).toFixed(2),
                  token: token.id
                }).then(function (response) {
                  _this0.paymentProcessing = false;
                  _this0.makeToast("success", _this0.$t("Create.TitleSale"), _this0.$t("Success"));
                  nprogress__WEBPACK_IMPORTED_MODULE_1___default().done();
                  _this0.$router.push({
                    name: "index_sales"
                  });
                })["catch"](function (error) {
                  _this0.paymentProcessing = false;
                  nprogress__WEBPACK_IMPORTED_MODULE_1___default().done();
                  _this0.makeToast("danger", _this0.$t("InvalidData"), _this0.$t("Failed"));
                });
              }
            case 2:
              return _context2.a(2);
          }
        }, _callee2);
      }))();
    },
    //--------------------------------- Create Sale -------------------------\\
    Create_Sale: function Create_Sale() {
      var _this1 = this;
      if (this.verifiedForm()) {
        // Start the progress bar.
        nprogress__WEBPACK_IMPORTED_MODULE_1___default().start();
        nprogress__WEBPACK_IMPORTED_MODULE_1___default().set(0.1);
        if (this.payment.Reglement == 'credit card') {
          if (this.stripe_key != '') {
            this.processPayment();
          } else {
            this.makeToast("danger", this.$t("credit_card_account_not_available"), this.$t("Failed"));
            nprogress__WEBPACK_IMPORTED_MODULE_1___default().done();
          }
        } else {
          this.paymentProcessing = true;
          var formData = new FormData();
          formData.append('date', this.sale.date);
          formData.append('client_id', this.sale.client_id);
          formData.append('warehouse_id', this.sale.warehouse_id);
          formData.append('statut', this.sale.statut);
          formData.append('notes', this.sale.notes || '');
          formData.append('tax_rate', this.sale.tax_rate ? this.sale.tax_rate : 0);
          formData.append('TaxNet', this.sale.TaxNet ? this.sale.TaxNet : 0);
          formData.append('discount', this.sale.discount ? this.sale.discount : 0);
          formData.append('shipping', this.sale.shipping ? this.sale.shipping : 0);
          formData.append('GrandTotal', this.GrandTotal);
          formData.append('details', JSON.stringify(this.details));
          formData.append('payment', JSON.stringify(this.payment));
          formData.append('amount', parseFloat(this.payment.amount).toFixed(2));
          formData.append('received_amount', parseFloat(this.payment.received_amount).toFixed(2));
          formData.append('change', parseFloat(this.payment.received_amount - this.payment.amount).toFixed(2));
          if (this.payment.Reglement == 'bank transfer' && this.payment.bank_account_id) {
            formData.append('bank_account_id', this.payment.bank_account_id);
          }
          if (this.payment.Reglement == 'bank transfer' && this.payment.payslip_file) {
            formData.append('payslip_file', this.payment.payslip_file);
          }
          axios.post("sales", formData, {
            headers: {
              'Content-Type': 'multipart/form-data'
            }
          }).then(function (response) {
            _this1.makeToast("success", _this1.$t("Create.TitleSale"), _this1.$t("Success"));
            nprogress__WEBPACK_IMPORTED_MODULE_1___default().done();
            _this1.paymentProcessing = false;
            _this1.$router.push({
              name: "index_sales"
            });
          })["catch"](function (error) {
            nprogress__WEBPACK_IMPORTED_MODULE_1___default().done();
            _this1.paymentProcessing = false;
            _this1.makeToast("danger", _this1.$t("InvalidData"), _this1.$t("Failed"));
          });
        }
      }
    },
    //-------------------------------- Get Last Detail Id -------------------------\\
    Last_Detail_id: function Last_Detail_id() {
      this.product.detail_id = 0;
      var len = this.details.length;
      this.product.detail_id = this.details[len - 1].detail_id + 1;
    },
    //---------------------------------Get Product Details ------------------------\\
    Get_Product_Details: function Get_Product_Details(product_id) {
      var _this10 = this;
      axios.get("products/" + product_id).then(function (response) {
        // Check if this is a package
        if (response.data.product_type === 'PACKAGE' && response.data.package_recipes && response.data.package_recipes.length > 0) {
          _this10.Expand_Package(response.data);
        } else {
          // Regular product
          _this10.product.discount = 0;
          _this10.product.DiscountNet = 0;
          _this10.product.discount_Method = "2";
          _this10.product.product_id = response.data.id;
          _this10.product.name = response.data.name;
          _this10.product.Net_price = response.data.Net_price;
          _this10.product.Unit_price = response.data.Unit_price;
          _this10.product.taxe = response.data.tax_price;
          _this10.product.tax_method = response.data.tax_method;
          _this10.product.tax_percent = response.data.tax_percent;
          _this10.product.unitSale = response.data.unitSale;
          _this10.product.fix_price = response.data.fix_price;
          _this10.product.sale_unit_id = response.data.sale_unit_id;
          _this10.product.is_imei = response.data.is_imei;
          _this10.product.imei_number = '';
          _this10.product.is_package = false;
          _this10.product.package_recipes = [];
          _this10.add_product();
          _this10.Calcul_Total();
        }
      });
    },
    //---------------------- Expand Package to Recipe Products ------------------------------\\
    Expand_Package: function Expand_Package(package_data) {
      var _this11 = this;
      return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
        var package_price, package_quantity, expanded_products, out_of_stock_products, warehouse_id, warehouse_response, warehouse_products, _loop, _ret, i, recipe_products_total, package_total, discount_amount, _t;
        return _regenerator().w(function (_context4) {
          while (1) switch (_context4.p = _context4.n) {
            case 0:
              package_price = package_data.Net_price || package_data.Total_price || 0;
              package_quantity = 1; // Default quantity when first added
              expanded_products = [];
              out_of_stock_products = []; // Get warehouse ID for stock checking
              warehouse_id = _this11.sale.warehouse_id;
              if (warehouse_id) {
                _context4.n = 1;
                break;
              }
              _this11.makeToast("danger", _this11.$t("Please_select_warehouse"), _this11.$t("Error"));
              return _context4.a(2);
            case 1:
              _context4.p = 1;
              _context4.n = 2;
              return axios.get("get_Products_by_warehouse/" + warehouse_id + "?stock=1&is_sale=1");
            case 2:
              warehouse_response = _context4.v;
              warehouse_products = warehouse_response.data; // Expand each recipe product
              _loop = /*#__PURE__*/_regenerator().m(function _loop() {
                var recipe, recipe_product, required_qty, expanded_product, unit_price, qty, tax_amount;
                return _regenerator().w(function (_context3) {
                  while (1) switch (_context3.n) {
                    case 0:
                      recipe = package_data.package_recipes[i];
                      recipe_product = warehouse_products.find(function (p) {
                        return p.id === recipe.product_id;
                      });
                      if (recipe_product) {
                        _context3.n = 1;
                        break;
                      }
                      out_of_stock_products.push(recipe.product_name);
                      return _context3.a(2, 0);
                    case 1:
                      // Check if stock is sufficient
                      required_qty = package_quantity * recipe.quantity;
                      if (!(recipe_product.qte_sale < required_qty)) {
                        _context3.n = 2;
                        break;
                      }
                      out_of_stock_products.push(recipe.product_name + " (".concat(_this11.$t('Required'), ": ").concat(required_qty, ", ").concat(_this11.$t('Available'), ": ").concat(recipe_product.qte_sale, ")"));
                      return _context3.a(2, 0);
                    case 2:
                      // Create expanded product detail
                      expanded_product = {
                        product_id: recipe.product_id,
                        code: recipe.product_code,
                        name: recipe.product_name,
                        Net_price: recipe.Net_price,
                        Unit_price: recipe.Unit_price,
                        fix_price: recipe.fix_price,
                        taxe: recipe.tax_price,
                        tax_method: recipe.tax_method,
                        tax_percent: recipe.TaxNet,
                        unitSale: recipe.unitSale,
                        sale_unit_id: recipe.unit_sale_id,
                        is_imei: recipe.is_imei || false,
                        imei_number: '',
                        discount: 0,
                        DiscountNet: 0,
                        discount_Method: "2",
                        quantity: required_qty,
                        stock: recipe_product.qte_sale,
                        fix_stock: recipe_product.qte,
                        product_variant_id: null,
                        is_package: false,
                        package_id: package_data.id,
                        // Track which package this came from
                        package_name: package_data.name,
                        is_expanded: true // Mark as expanded from package
                      }; // Calculate initial subtotal
                      unit_price = expanded_product.Unit_price;
                      qty = expanded_product.quantity;
                      tax_amount = expanded_product.taxe * qty;
                      expanded_product.subtotal = unit_price * qty + tax_amount;
                      expanded_products.push(expanded_product);
                    case 3:
                      return _context3.a(2);
                  }
                }, _loop);
              });
              i = 0;
            case 3:
              if (!(i < package_data.package_recipes.length)) {
                _context4.n = 6;
                break;
              }
              return _context4.d(_regeneratorValues(_loop()), 4);
            case 4:
              _ret = _context4.v;
              if (!(_ret === 0)) {
                _context4.n = 5;
                break;
              }
              return _context4.a(3, 5);
            case 5:
              i++;
              _context4.n = 3;
              break;
            case 6:
              if (!(out_of_stock_products.length > 0)) {
                _context4.n = 7;
                break;
              }
              _this11.makeToast("danger", _this11.$t("Some_recipe_products_are_out_of_stock") + ": " + out_of_stock_products.join(", "), _this11.$t("Error"));
              return _context4.a(2);
            case 7:
              // Calculate total of all recipe products (without any discount)
              recipe_products_total = 0;
              expanded_products.forEach(function (expanded) {
                recipe_products_total += expanded.subtotal;
              });

              // Calculate discount = recipe_products_total - package_price
              // This discount will be applied at order level, not to individual products
              package_total = package_price * package_quantity;
              discount_amount = recipe_products_total - package_total; // Add all expanded products to details (without individual discounts)
              expanded_products.forEach(function (expanded, index) {
                if (_this11.details.length > 0) {
                  _this11.Last_Detail_id();
                } else if (_this11.details.length === 0) {
                  expanded.detail_id = 1;
                }

                // Don't apply discount to individual products, keep them at full price
                expanded.discount = 0;
                expanded.DiscountNet = 0;
                _this11.details.push(expanded);
              });

              // Set the order-level discount to make grand total equal package price
              _this11.sale.discount = discount_amount;
              _this11.Calcul_Total();
              _context4.n = 9;
              break;
            case 8:
              _context4.p = 8;
              _t = _context4.v;
              _this11.makeToast("danger", _this11.$t("Error_loading_recipe_product"), _this11.$t("Failed"));
            case 9:
              return _context4.a(2);
          }
        }, _callee3, null, [[1, 8]]);
      }))();
    },
    //---------------------------------------Get Elements ------------------------------\\
    //---------------------------------- Get SETTINGS ----------------\\
    Get_Settings: function Get_Settings() {
      var _this12 = this;
      return axios.get("get_Settings_data").then(function (response) {
        if (response.data.settings) {
          _this12.isBankAllowed = response.data.settings.is_bank_allowed == 1 || response.data.settings.is_bank_allowed === true;
        } else {
          _this12.isBankAllowed = false;
        }
        if (!_this12.isBankAllowed && _this12.payment.Reglement === 'bank transfer') {
          _this12.payment.Reglement = 'Cash';
          _this12.payment.bank_account_id = '';
        }
      })["catch"](function (error) {
        _this12.isBankAllowed = false;
      });
    },
    GetElements: function GetElements() {
      var _this13 = this;
      axios.get("sales/create").then(function (response) {
        _this13.clients = response.data.clients;
        _this13.warehouses = response.data.warehouses;
        _this13.stripe_key = response.data.stripe_key;
        if (_this13.isBankAllowed) {
          _this13.bankAccounts = response.data.bank_accounts || [];
        } else {
          _this13.bankAccounts = [];
        }
        _this13.isLoading = false;
      })["catch"](function (response) {
        setTimeout(function () {
          _this13.isLoading = false;
        }, 500);
      });
    },
    //---------------------- Payslip File Handling ------------------------------\\
    onPayslipFileChange: function onPayslipFileChange(event) {
      var file = event.target.files[0];
      if (file) {
        // Validate file type (must be image or PDF)
        var validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp', 'application/pdf'];
        if (!validTypes.includes(file.type)) {
          this.makeToast("danger", this.$t("File_must_be_an_image_or_PDF"), this.$t("Failed"));
          this.clearPayslipFile();
          return;
        }

        // Validate file size (max 1MB)
        var maxSize = 1 * 1024 * 1024; // 1MB in bytes
        if (file.size > maxSize) {
          this.makeToast("danger", this.$t("File_size_must_not_exceed_1MB"), this.$t("Failed"));
          this.clearPayslipFile();
          return;
        }
        this.payment.payslip_file = file;
      }
    },
    clearPayslipFile: function clearPayslipFile() {
      this.payment.payslip_file = null;
      // Reset file input using ref
      if (this.$refs.payslipFileInput) {
        this.$refs.payslipFileInput.reset();
      }
    },
    formatFileSize: function formatFileSize(bytes) {
      if (bytes === 0) return '0 Bytes';
      var k = 1024;
      var sizes = ['Bytes', 'KB', 'MB'];
      var i = Math.floor(Math.log(bytes) / Math.log(k));
      return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
    }
  },
  //----------------------------- Created function-------------------
  created: function created() {
    var _this14 = this;
    this.Get_Settings().then(function () {
      _this14.GetElements();
    });
  }
});

/***/ },

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./resources/src/components/common/EthiopianDatePicker.vue?vue&type=template&id=53a48b03&scoped=true"
/*!********************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./resources/src/components/common/EthiopianDatePicker.vue?vue&type=template&id=53a48b03&scoped=true ***!
  \********************************************************************************************************************************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   render: () => (/* binding */ render),
/* harmony export */   staticRenderFns: () => (/* binding */ staticRenderFns)
/* harmony export */ });
var render = function render() {
  var _vm = this,
    _c = _vm._self._c;
  return _c("div", {
    staticClass: "ethiopian-date-picker"
  }, [_c("b-input-group", [_c("b-form-input", {
    attrs: {
      placeholder: _vm.placeholder,
      value: _vm.displayValue,
      readonly: ""
    },
    on: {
      focus: function focus($event) {
        _vm.open = true;
      },
      click: function click($event) {
        _vm.open = true;
      }
    }
  }), _vm._v(" "), _c("b-input-group-append", [_c("b-button", {
    attrs: {
      variant: "outline-secondary"
    },
    on: {
      click: _vm.togglePopup
    }
  }, [_c("i", {
    staticClass: "i-Calendar"
  })])], 1)], 1), _vm._v(" "), _vm.open ? _c("div", {
    staticClass: "et-calendar-popup card"
  }, [_c("div", {
    staticClass: "card-body p-2"
  }, [_c("div", {
    staticClass: "d-flex justify-content-between align-items-center mb-2"
  }, [_c("b-button", {
    attrs: {
      size: "sm",
      variant: "light"
    },
    on: {
      click: _vm.prevMonth
    }
  }, [_vm._v("\n          ‹\n        ")]), _vm._v(" "), _c("strong", [_vm._v("\n          " + _vm._s(_vm.currentMonthName) + " " + _vm._s(_vm.currentYear) + "\n        ")]), _vm._v(" "), _c("b-button", {
    attrs: {
      size: "sm",
      variant: "light"
    },
    on: {
      click: _vm.nextMonth
    }
  }, [_vm._v("\n          ›\n        ")])], 1), _vm._v(" "), _c("div", {
    staticClass: "et-calendar-grid text-center mb-2"
  }, [_vm._l(_vm.dayNames, function (d) {
    return _c("div", {
      key: "d-" + d,
      staticClass: "et-calendar-cell et-calendar-header"
    }, [_vm._v("\n          " + _vm._s(d) + "\n        ")]);
  }), _vm._v(" "), _vm._l(_vm.monthDays, function (day, index) {
    return [day === null ? _c("div", {
      key: "empty-".concat(index),
      staticClass: "et-calendar-cell"
    }) : _c("button", {
      key: day.key,
      staticClass: "et-calendar-cell et-calendar-day btn btn-sm",
      "class": {
        "btn-primary text-white": _vm.isSelected(day),
        "btn-outline-light": !_vm.isSelected(day)
      },
      attrs: {
        type: "button"
      },
      on: {
        click: function click($event) {
          return _vm.selectDay(day);
        }
      }
    }, [_vm._v("\n            " + _vm._s(day.day) + "\n          ")])];
  })], 2), _vm._v(" "), _c("div", {
    staticClass: "text-right"
  }, [_c("b-button", {
    attrs: {
      size: "sm",
      variant: "outline-secondary"
    },
    on: {
      click: _vm.close
    }
  }, [_vm._v("\n          " + _vm._s(_vm.$t ? _vm.$t("Close") : "Close") + "\n        ")])], 1)])]) : _vm._e()], 1);
};
var staticRenderFns = [];
render._withStripped = true;


/***/ },

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./resources/src/views/app/pages/sales/create_sale.vue?vue&type=template&id=e1ed42cc"
/*!****************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./resources/src/views/app/pages/sales/create_sale.vue?vue&type=template&id=e1ed42cc ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   render: () => (/* binding */ render),
/* harmony export */   staticRenderFns: () => (/* binding */ staticRenderFns)
/* harmony export */ });
var render = function render() {
  var _vm = this,
    _c = _vm._self._c;
  return _c("div", {
    staticClass: "main-content"
  }, [_c("breadcumb", {
    attrs: {
      page: _vm.$t("AddSale"),
      folder: _vm.$t("ListSales")
    }
  }), _vm._v(" "), _vm.isLoading ? _c("div", {
    staticClass: "loading_page spinner spinner-primary mr-3"
  }) : _vm._e(), _vm._v(" "), !_vm.isLoading ? _c("validation-observer", {
    ref: "create_sale"
  }, [_c("b-form", {
    on: {
      submit: function submit($event) {
        $event.preventDefault();
        return _vm.Submit_Sale.apply(null, arguments);
      }
    }
  }, [_c("b-row", [_c("b-col", {
    attrs: {
      lg: "12",
      md: "12",
      sm: "12"
    }
  }, [_c("b-card", [_c("b-row", [_c("b-col", {
    staticClass: "mb-3",
    attrs: {
      lg: "4",
      md: "4",
      sm: "12"
    }
  }, [_c("validation-provider", {
    attrs: {
      name: "date",
      rules: {
        required: true
      }
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function fn(validationContext) {
        return [_c("b-form-group", {
          attrs: {
            label: _vm.$t("date") + " " + "*"
          }
        }, [_c("EthiopianDatePicker", {
          attrs: {
            state: _vm.getValidationState(validationContext),
            "aria-describedby": "date-feedback",
            placeholder: _vm.$t("date")
          },
          model: {
            value: _vm.sale.date,
            callback: function callback($$v) {
              _vm.$set(_vm.sale, "date", $$v);
            },
            expression: "sale.date"
          }
        }), _vm._v(" "), _c("b-form-invalid-feedback", {
          attrs: {
            id: "OrderTax-feedback"
          }
        }, [_vm._v(_vm._s(validationContext.errors[0]))])], 1)];
      }
    }], null, false, 136897905)
  })], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mb-3",
    attrs: {
      lg: "4",
      md: "4",
      sm: "12"
    }
  }, [_c("validation-provider", {
    attrs: {
      name: "Customer",
      rules: {
        required: true
      }
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function fn(_ref) {
        var valid = _ref.valid,
          errors = _ref.errors;
        return _c("b-form-group", {
          attrs: {
            label: _vm.$t("Customer") + " " + "*"
          }
        }, [_c("v-select", {
          "class": {
            "is-invalid": !!errors.length
          },
          attrs: {
            state: errors[0] ? false : valid ? true : null,
            reduce: function reduce(label) {
              return label.value;
            },
            placeholder: _vm.$t("Choose_Customer"),
            options: _vm.clients.map(function (clients) {
              return {
                label: clients.name,
                value: clients.id
              };
            })
          },
          model: {
            value: _vm.sale.client_id,
            callback: function callback($$v) {
              _vm.$set(_vm.sale, "client_id", $$v);
            },
            expression: "sale.client_id"
          }
        }), _vm._v(" "), _c("b-form-invalid-feedback", [_vm._v(_vm._s(errors[0]))])], 1);
      }
    }], null, false, 1559569131)
  })], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mb-3",
    attrs: {
      lg: "4",
      md: "4",
      sm: "12"
    }
  }, [_c("validation-provider", {
    attrs: {
      name: "warehouse",
      rules: {
        required: true
      }
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function fn(_ref2) {
        var valid = _ref2.valid,
          errors = _ref2.errors;
        return _c("b-form-group", {
          attrs: {
            label: _vm.$t("warehouse") + " " + "*"
          }
        }, [_c("v-select", {
          "class": {
            "is-invalid": !!errors.length
          },
          attrs: {
            state: errors[0] ? false : valid ? true : null,
            disabled: _vm.details.length > 0,
            reduce: function reduce(label) {
              return label.value;
            },
            placeholder: _vm.$t("Choose_Warehouse"),
            options: _vm.warehouses.map(function (warehouses) {
              return {
                label: warehouses.name,
                value: warehouses.id
              };
            })
          },
          on: {
            input: _vm.Selected_Warehouse
          },
          model: {
            value: _vm.sale.warehouse_id,
            callback: function callback($$v) {
              _vm.$set(_vm.sale, "warehouse_id", $$v);
            },
            expression: "sale.warehouse_id"
          }
        }), _vm._v(" "), _c("b-form-invalid-feedback", [_vm._v(_vm._s(errors[0]))])], 1);
      }
    }], null, false, 1961133601)
  })], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mb-5",
    attrs: {
      md: "12"
    }
  }, [_c("h6", [_vm._v(_vm._s(_vm.$t("ProductName")))]), _vm._v(" "), _c("div", {
    staticClass: "autocomplete",
    attrs: {
      id: "autocomplete"
    }
  }, [_c("input", {
    ref: "product_autocomplete",
    staticClass: "autocomplete-input",
    attrs: {
      placeholder: _vm.$t("Scan_Search_Product_by_Code_Name")
    },
    on: {
      input: function input(e) {
        return _vm.search_input = e.target.value;
      },
      keyup: function keyup($event) {
        return _vm.search(_vm.search_input);
      },
      focus: _vm.handleFocus,
      blur: _vm.handleBlur
    }
  }), _vm._v(" "), _c("ul", {
    directives: [{
      name: "show",
      rawName: "v-show",
      value: _vm.focused,
      expression: "focused"
    }],
    staticClass: "autocomplete-result-list"
  }, _vm._l(_vm.product_filter, function (product_fil) {
    return _c("li", {
      staticClass: "autocomplete-result",
      on: {
        mousedown: function mousedown($event) {
          return _vm.SearchProduct(product_fil);
        }
      }
    }, [_vm._v("\n                      " + _vm._s(_vm.getResultValue(product_fil)) + "\n                      "), product_fil.is_package ? _c("span", {
      staticClass: "badge badge-info ml-2"
    }, [_vm._v(_vm._s(_vm.$t("Package")))]) : _vm._e()]);
  }), 0)])]), _vm._v(" "), _c("b-col", {
    staticClass: "mb-4",
    attrs: {
      md: "12"
    }
  }, [_c("h5", [_vm._v(_vm._s(_vm.$t("order_products")) + " *")]), _vm._v(" "), _c("div", {
    staticClass: "table-responsive"
  }, [_c("table", {
    staticClass: "table table-hover"
  }, [_c("thead", {
    staticClass: "bg-gray-300"
  }, [_c("tr", [_c("th", {
    attrs: {
      scope: "col"
    }
  }, [_vm._v("#")]), _vm._v(" "), _c("th", {
    attrs: {
      scope: "col"
    }
  }, [_vm._v(_vm._s(_vm.$t("ProductName")))]), _vm._v(" "), _c("th", {
    attrs: {
      scope: "col"
    }
  }, [_vm._v(_vm._s(_vm.$t("Net_Unit_Price")))]), _vm._v(" "), _c("th", {
    attrs: {
      scope: "col"
    }
  }, [_vm._v(_vm._s(_vm.$t("CurrentStock")))]), _vm._v(" "), _c("th", {
    attrs: {
      scope: "col"
    }
  }, [_vm._v(_vm._s(_vm.$t("Qty")))]), _vm._v(" "), _c("th", {
    attrs: {
      scope: "col"
    }
  }, [_vm._v(_vm._s(_vm.$t("Discount")))]), _vm._v(" "), _c("th", {
    attrs: {
      scope: "col"
    }
  }, [_vm._v(_vm._s(_vm.$t("Tax")))]), _vm._v(" "), _c("th", {
    attrs: {
      scope: "col"
    }
  }, [_vm._v(_vm._s(_vm.$t("SubTotal")))]), _vm._v(" "), _c("th", {
    staticClass: "text-center",
    attrs: {
      scope: "col"
    }
  }, [_c("i", {
    staticClass: "i-Close-Window text-25"
  })])])]), _vm._v(" "), _c("tbody", [_vm.details.length <= 0 ? _c("tr", [_c("td", {
    attrs: {
      colspan: "9"
    }
  }, [_vm._v(_vm._s(_vm.$t("NodataAvailable")))])]) : _vm._e(), _vm._v(" "), _vm._l(_vm.details, function (detail, index) {
    return [detail.is_expanded && (index === 0 || _vm.details[index - 1].package_id !== detail.package_id || !_vm.details[index - 1].is_expanded) ? _c("tr", {
      key: "header-" + detail.package_id,
      staticClass: "bg-light"
    }, [_c("td", {
      staticClass: "font-weight-bold",
      attrs: {
        colspan: "9"
      }
    }, [_c("i", {
      staticClass: "i-Box-Full mr-2"
    }), _vm._v(_vm._s(_vm.$t("Package")) + ": " + _vm._s(detail.package_name) + "\n                          ")])]) : _vm._e(), _vm._v(" "), _c("tr", {
      key: detail.detail_id,
      "class": {
        "bg-light": detail.is_expanded
      }
    }, [_c("td", [_vm._v(_vm._s(detail.detail_id))]), _vm._v(" "), _c("td", [_c("span", [_vm._v(_vm._s(detail.code))]), _vm._v(" "), _c("br"), _vm._v(" "), _c("span", {
      staticClass: "badge badge-success"
    }, [_vm._v(_vm._s(detail.name))]), _vm._v(" "), detail.is_package ? _c("span", {
      staticClass: "badge badge-info ml-1"
    }, [_vm._v(_vm._s(_vm.$t("Package")))]) : _vm._e(), _vm._v(" "), detail.is_expanded ? _c("span", {
      staticClass: "badge badge-secondary ml-1"
    }, [_vm._v(_vm._s(_vm.$t("RecipeProduct")))]) : _vm._e()]), _vm._v(" "), _c("td", [_vm._v(_vm._s(_vm.currentUser.currency) + " " + _vm._s(_vm.formatNumber(detail.Net_price, 3)))]), _vm._v(" "), _c("td", [_c("span", {
      staticClass: "badge badge-outline-warning"
    }, [_vm._v(_vm._s(detail.stock) + " " + _vm._s(detail.unitSale))])]), _vm._v(" "), _c("td", [_c("div", {
      staticClass: "quantity"
    }, [_c("b-input-group", [_c("b-input-group-prepend", [_c("span", {
      staticClass: "btn btn-primary btn-sm",
      on: {
        click: function click($event) {
          return _vm.decrement(detail, detail.detail_id);
        }
      }
    }, [_vm._v("-")])]), _vm._v(" "), _c("input", {
      directives: [{
        name: "model",
        rawName: "v-model.number",
        value: detail.quantity,
        expression: "detail.quantity",
        modifiers: {
          number: true
        }
      }],
      staticClass: "form-control",
      attrs: {
        min: 0.0,
        max: detail.stock
      },
      domProps: {
        value: detail.quantity
      },
      on: {
        keyup: function keyup($event) {
          return _vm.Verified_Qty(detail, detail.detail_id);
        },
        input: function input($event) {
          if ($event.target.composing) return;
          _vm.$set(detail, "quantity", _vm._n($event.target.value));
        },
        blur: function blur($event) {
          return _vm.$forceUpdate();
        }
      }
    }), _vm._v(" "), _c("b-input-group-append", [_c("span", {
      staticClass: "btn btn-primary btn-sm",
      on: {
        click: function click($event) {
          return _vm.increment(detail, detail.detail_id);
        }
      }
    }, [_vm._v("+")])])], 1)], 1)]), _vm._v(" "), _c("td", [_vm._v(_vm._s(_vm.currentUser.currency) + " " + _vm._s(_vm.formatNumber(detail.DiscountNet * detail.quantity, 2)))]), _vm._v(" "), _c("td", [_vm._v(_vm._s(_vm.currentUser.currency) + " " + _vm._s(_vm.formatNumber(detail.taxe * detail.quantity, 2)))]), _vm._v(" "), _c("td", [_vm._v(_vm._s(_vm.currentUser.currency) + " " + _vm._s(detail.subtotal.toFixed(2)))]), _vm._v(" "), _c("td", [_c("i", {
      staticClass: "i-Edit text-25 text-success",
      on: {
        click: function click($event) {
          return _vm.Modal_Updat_Detail(detail);
        }
      }
    }), _vm._v(" "), _c("i", {
      staticClass: "i-Close-Window text-25 text-danger",
      on: {
        click: function click($event) {
          return _vm.delete_Product_Detail(detail.detail_id);
        }
      }
    })])]), _vm._v(" "), detail.is_expanded && (index === _vm.details.length - 1 || !_vm.details[index + 1].is_expanded || _vm.details[index + 1].package_id !== detail.package_id) ? _c("tr", {
      key: "subtotal-" + detail.package_id,
      staticClass: "bg-info text-white font-weight-bold"
    }, [_c("td", {
      staticClass: "text-right",
      attrs: {
        colspan: "7"
      }
    }, [_vm._v(_vm._s(_vm.$t("Subtotal")) + " (" + _vm._s(_vm.$t("RecipeProducts")) + "):")]), _vm._v(" "), _c("td", [_vm._v(_vm._s(_vm.currentUser.currency) + " " + _vm._s(_vm.getPackageSubtotal(detail.package_id).toFixed(2)))]), _vm._v(" "), _c("td")]) : _vm._e()];
  })], 2)])])]), _vm._v(" "), _c("div", {
    staticClass: "offset-md-9 col-md-3 mt-4"
  }, [_c("table", {
    staticClass: "table table-striped table-sm"
  }, [_c("tbody", [_c("tr", [_c("td", {
    staticClass: "bold"
  }, [_vm._v(_vm._s(_vm.$t("OrderTax")))]), _vm._v(" "), _c("td", [_c("span", [_vm._v(_vm._s(_vm.currentUser.currency) + " " + _vm._s(_vm.sale.TaxNet.toFixed(2)) + " (" + _vm._s(_vm.formatNumber(_vm.sale.tax_rate, 2)) + " %)")])])]), _vm._v(" "), _c("tr", [_c("td", {
    staticClass: "bold"
  }, [_vm._v(_vm._s(_vm.$t("Discount")))]), _vm._v(" "), _c("td", [_vm._v(_vm._s(_vm.currentUser.currency) + " " + _vm._s(_vm.sale.discount.toFixed(2)))])]), _vm._v(" "), _c("tr", [_c("td", {
    staticClass: "bold"
  }, [_vm._v(_vm._s(_vm.$t("Shipping")))]), _vm._v(" "), _c("td", [_vm._v(_vm._s(_vm.currentUser.currency) + " " + _vm._s(_vm.sale.shipping.toFixed(2)))])]), _vm._v(" "), _c("tr", [_c("td", [_c("span", {
    staticClass: "font-weight-bold"
  }, [_vm._v(_vm._s(_vm.$t("Total")))])]), _vm._v(" "), _c("td", [_c("span", {
    staticClass: "font-weight-bold"
  }, [_vm._v(_vm._s(_vm.currentUser.currency) + " " + _vm._s(_vm.GrandTotal.toFixed(2)))])])])])])]), _vm._v(" "), _c("b-col", {
    staticClass: "mb-3",
    attrs: {
      lg: "4",
      md: "4",
      sm: "12"
    }
  }, [_c("validation-provider", {
    attrs: {
      name: "Order Tax",
      rules: {
        regex: /^\d*\.?\d*$/
      }
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function fn(validationContext) {
        return [_c("b-form-group", {
          attrs: {
            label: _vm.$t("OrderTax")
          }
        }, [_c("b-input-group", {
          attrs: {
            append: "%"
          }
        }, [_c("b-form-input", {
          attrs: {
            state: _vm.getValidationState(validationContext),
            "aria-describedby": "OrderTax-feedback",
            label: "Order Tax"
          },
          on: {
            keyup: function keyup($event) {
              return _vm.keyup_OrderTax();
            }
          },
          model: {
            value: _vm.sale.tax_rate,
            callback: function callback($$v) {
              _vm.$set(_vm.sale, "tax_rate", _vm._n($$v));
            },
            expression: "sale.tax_rate"
          }
        })], 1), _vm._v(" "), _c("b-form-invalid-feedback", {
          attrs: {
            id: "OrderTax-feedback"
          }
        }, [_vm._v(_vm._s(validationContext.errors[0]))])], 1)];
      }
    }], null, false, 2557352802)
  })], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mb-3",
    attrs: {
      lg: "4",
      md: "4",
      sm: "12"
    }
  }, [_c("validation-provider", {
    attrs: {
      name: "Discount",
      rules: {
        regex: /^\d*\.?\d*$/
      }
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function fn(validationContext) {
        return [_c("b-form-group", {
          attrs: {
            label: _vm.$t("Discount")
          }
        }, [_c("b-input-group", {
          attrs: {
            append: _vm.currentUser.currency
          }
        }, [_c("b-form-input", {
          attrs: {
            state: _vm.getValidationState(validationContext),
            "aria-describedby": "Discount-feedback",
            label: "Discount"
          },
          on: {
            keyup: function keyup($event) {
              return _vm.keyup_Discount();
            }
          },
          model: {
            value: _vm.sale.discount,
            callback: function callback($$v) {
              _vm.$set(_vm.sale, "discount", _vm._n($$v));
            },
            expression: "sale.discount"
          }
        })], 1), _vm._v(" "), _c("b-form-invalid-feedback", {
          attrs: {
            id: "Discount-feedback"
          }
        }, [_vm._v(_vm._s(validationContext.errors[0]))])], 1)];
      }
    }], null, false, 1543927045)
  })], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mb-3",
    attrs: {
      lg: "4",
      md: "4",
      sm: "12"
    }
  }, [_c("validation-provider", {
    attrs: {
      name: "Shipping",
      rules: {
        regex: /^\d*\.?\d*$/
      }
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function fn(validationContext) {
        return [_c("b-form-group", {
          attrs: {
            label: _vm.$t("Shipping")
          }
        }, [_c("b-input-group", {
          attrs: {
            append: _vm.currentUser.currency
          }
        }, [_c("b-form-input", {
          attrs: {
            state: _vm.getValidationState(validationContext),
            "aria-describedby": "Shipping-feedback",
            label: "Shipping"
          },
          on: {
            keyup: function keyup($event) {
              return _vm.keyup_Shipping();
            }
          },
          model: {
            value: _vm.sale.shipping,
            callback: function callback($$v) {
              _vm.$set(_vm.sale, "shipping", _vm._n($$v));
            },
            expression: "sale.shipping"
          }
        })], 1), _vm._v(" "), _c("b-form-invalid-feedback", {
          attrs: {
            id: "Shipping-feedback"
          }
        }, [_vm._v(_vm._s(validationContext.errors[0]))])], 1)];
      }
    }], null, false, 1943903941)
  })], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mb-3",
    attrs: {
      lg: "4",
      md: "4",
      sm: "12"
    }
  }, [_c("validation-provider", {
    attrs: {
      name: "Status",
      rules: {
        required: true
      }
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function fn(_ref3) {
        var valid = _ref3.valid,
          errors = _ref3.errors;
        return _c("b-form-group", {
          attrs: {
            label: _vm.$t("Status") + " " + "*"
          }
        }, [_c("v-select", {
          "class": {
            "is-invalid": !!errors.length
          },
          attrs: {
            state: errors[0] ? false : valid ? true : null,
            reduce: function reduce(label) {
              return label.value;
            },
            placeholder: _vm.$t("Choose_Status"),
            options: [{
              label: "completed",
              value: "completed"
            }, {
              label: "Pending",
              value: "pending"
            }, {
              label: "ordered",
              value: "ordered"
            }]
          },
          model: {
            value: _vm.sale.statut,
            callback: function callback($$v) {
              _vm.$set(_vm.sale, "statut", $$v);
            },
            expression: "sale.statut"
          }
        }), _vm._v(" "), _c("b-form-invalid-feedback", [_vm._v(_vm._s(errors[0]))])], 1);
      }
    }], null, false, 255606126)
  })], 1), _vm._v(" "), _c("b-col", {
    attrs: {
      md: "4"
    }
  }, [_c("validation-provider", {
    attrs: {
      name: "PaymentStatus"
    }
  }, [_c("b-form-group", {
    attrs: {
      label: _vm.$t("PaymentStatus")
    }
  }, [_c("v-select", {
    attrs: {
      reduce: function reduce(label) {
        return label.value;
      },
      placeholder: _vm.$t("Choose_Status"),
      options: [{
        label: "Paid",
        value: "paid"
      }, {
        label: "partial",
        value: "partial"
      }, {
        label: "Pending",
        value: "pending"
      }]
    },
    on: {
      input: _vm.Selected_PaymentStatus
    },
    model: {
      value: _vm.payment.status,
      callback: function callback($$v) {
        _vm.$set(_vm.payment, "status", $$v);
      },
      expression: "payment.status"
    }
  })], 1)], 1)], 1), _vm._v(" "), _vm.payment.status != "pending" ? _c("b-col", {
    attrs: {
      md: "4"
    }
  }, [_c("validation-provider", {
    attrs: {
      name: "Payment choice",
      rules: {
        required: true
      }
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function fn(_ref4) {
        var valid = _ref4.valid,
          errors = _ref4.errors;
        return _c("b-form-group", {
          attrs: {
            label: _vm.$t("Paymentchoice") + " " + "*"
          }
        }, [_c("v-select", {
          "class": {
            "is-invalid": !!errors.length
          },
          attrs: {
            state: errors[0] ? false : valid ? true : null,
            reduce: function reduce(label) {
              return label.value;
            },
            placeholder: _vm.$t("PleaseSelect"),
            options: _vm.paymentOptions
          },
          on: {
            input: _vm.Selected_PaymentMethod
          },
          model: {
            value: _vm.payment.Reglement,
            callback: function callback($$v) {
              _vm.$set(_vm.payment, "Reglement", $$v);
            },
            expression: "payment.Reglement"
          }
        }), _vm._v(" "), _c("b-form-invalid-feedback", [_vm._v(_vm._s(errors[0]))])], 1);
      }
    }], null, false, 3312591591)
  })], 1) : _vm._e(), _vm._v(" "), _vm.payment.status != "pending" ? _c("b-col", {
    attrs: {
      md: "4"
    }
  }, [_c("validation-provider", {
    attrs: {
      name: "Received Amount",
      rules: {
        required: true,
        regex: /^\d*\.?\d*$/
      }
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function fn(validationContext) {
        return [_c("b-form-group", {
          attrs: {
            label: _vm.$t("Received_Amount") + " " + "*"
          }
        }, [_c("b-form-input", {
          attrs: {
            label: "Received_Amount",
            placeholder: _vm.$t("Received_Amount"),
            state: _vm.getValidationState(validationContext),
            "aria-describedby": "Received_Amount-feedback"
          },
          on: {
            keyup: function keyup($event) {
              return _vm.Verified_Received_Amount(_vm.payment.received_amount);
            }
          },
          model: {
            value: _vm.payment.received_amount,
            callback: function callback($$v) {
              _vm.$set(_vm.payment, "received_amount", _vm._n($$v));
            },
            expression: "payment.received_amount"
          }
        }), _vm._v(" "), _c("b-form-invalid-feedback", {
          attrs: {
            id: "Received_Amount-feedback"
          }
        }, [_vm._v(_vm._s(validationContext.errors[0]))])], 1)];
      }
    }], null, false, 4075423960)
  })], 1) : _vm._e(), _vm._v(" "), _vm.payment.status != "pending" ? _c("b-col", {
    attrs: {
      md: "4"
    }
  }, [_c("validation-provider", {
    attrs: {
      name: "Amount",
      rules: {
        required: true,
        regex: /^\d*\.?\d*$/
      }
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function fn(validationContext) {
        return [_c("b-form-group", {
          attrs: {
            label: _vm.$t("Paying_Amount") + " " + "*"
          }
        }, [_c("b-form-input", {
          attrs: {
            disabled: _vm.payment.status == "paid",
            label: "Amount",
            placeholder: _vm.$t("Paying_Amount"),
            state: _vm.getValidationState(validationContext),
            "aria-describedby": "Amount-feedback"
          },
          on: {
            keyup: function keyup($event) {
              return _vm.Verified_paidAmount(_vm.payment.amount);
            }
          },
          model: {
            value: _vm.payment.amount,
            callback: function callback($$v) {
              _vm.$set(_vm.payment, "amount", _vm._n($$v));
            },
            expression: "payment.amount"
          }
        }), _vm._v(" "), _c("b-form-invalid-feedback", {
          attrs: {
            id: "Amount-feedback"
          }
        }, [_vm._v(_vm._s(validationContext.errors[0]))])], 1)];
      }
    }], null, false, 1383817694)
  })], 1) : _vm._e(), _vm._v(" "), _vm.payment.status != "pending" ? _c("b-col", {
    attrs: {
      md: "4"
    }
  }, [_c("label", [_vm._v(_vm._s(_vm.$t("Change")) + " :")]), _vm._v(" "), _c("p", {
    staticClass: "change_amount"
  }, [_vm._v(_vm._s(parseFloat(_vm.payment.received_amount - _vm.payment.amount).toFixed(2)))])]) : _vm._e(), _vm._v(" "), _vm.payment.status != "pending" && _vm.payment.Reglement == "credit card" ? _c("b-col", {
    staticClass: "mt-3",
    attrs: {
      md: "12"
    }
  }, [_c("form", {
    attrs: {
      id: "payment-form"
    }
  }, [_c("label", {
    staticClass: "leading-7 text-sm text-gray-600",
    attrs: {
      "for": "card-element"
    }
  }, [_vm._v(_vm._s(_vm.$t("Credit_Card_Info")))]), _vm._v(" "), _c("div", {
    attrs: {
      id: "card-element"
    }
  }), _vm._v(" "), _c("div", {
    attrs: {
      id: "card-errors",
      role: "alert"
    }
  })])]) : _vm._e(), _vm._v(" "), _vm.payment.status != "pending" && _vm.payment.Reglement == "bank transfer" ? [_vm.payment.status != "pending" && _vm.payment.Reglement == "bank transfer" ? _c("b-col", {
    attrs: {
      md: "6",
      lg: "6",
      sm: "12"
    }
  }, [_c("validation-provider", {
    attrs: {
      name: "Bank Account",
      rules: {
        required: true
      }
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function fn(_ref5) {
        var valid = _ref5.valid,
          errors = _ref5.errors;
        return _c("b-form-group", {
          attrs: {
            label: _vm.$t("Bank_Account") + " " + "*"
          }
        }, [_c("v-select", {
          "class": {
            "is-invalid": !!errors.length
          },
          attrs: {
            state: errors[0] ? false : valid ? true : null,
            reduce: function reduce(label) {
              return label.value;
            },
            placeholder: _vm.$t("PleaseSelect"),
            options: _vm.bankAccounts.map(function (account) {
              var bankName = account.bank_name || "N/A";
              return {
                label: "".concat(account.account_name || "", " - ").concat(account.account_number || "", " (").concat(bankName, ")"),
                value: account.id
              };
            })
          },
          model: {
            value: _vm.payment.bank_account_id,
            callback: function callback($$v) {
              _vm.$set(_vm.payment, "bank_account_id", $$v);
            },
            expression: "payment.bank_account_id"
          }
        }), _vm._v(" "), _c("b-form-invalid-feedback", [_vm._v(_vm._s(errors[0]))])], 1);
      }
    }], null, false, 1076927012)
  })], 1) : _vm._e(), _vm._v(" "), _vm.payment.status != "pending" && _vm.payment.Reglement == "bank transfer" ? _c("b-col", {
    attrs: {
      md: "6",
      lg: "6",
      sm: "12"
    }
  }, [_c("b-form-group", {
    attrs: {
      label: _vm.$t("Payslip_Attachment") + " (" + _vm.$t("Optional") + ")"
    }
  }, [_c("b-form-file", {
    ref: "payslipFileInput",
    attrs: {
      accept: "image/*,.pdf",
      placeholder: _vm.$t("Choose_file"),
      "browse-text": _vm.$t("Browse")
    },
    on: {
      change: _vm.onPayslipFileChange
    },
    model: {
      value: _vm.payment.payslip_file,
      callback: function callback($$v) {
        _vm.$set(_vm.payment, "payslip_file", $$v);
      },
      expression: "payment.payslip_file"
    }
  }), _vm._v(" "), _c("small", {
    staticClass: "form-text text-muted"
  }, [_vm._v("\n                      " + _vm._s(_vm.$t("Max_file_size")) + ": 1MB (" + _vm._s(_vm.$t("PNG_JPG_or_other_image_formats")) + ", PDF)\n                    ")]), _vm._v(" "), _vm.payment.payslip_file ? _c("div", {
    staticClass: "mt-2"
  }, [_c("small", {
    staticClass: "text-success"
  }, [_c("i", {
    staticClass: "i-Check"
  }), _vm._v(" " + _vm._s(_vm.payment.payslip_file.name) + " \n                        (" + _vm._s(_vm.formatFileSize(_vm.payment.payslip_file.size)) + ")\n                      ")]), _vm._v(" "), _c("b-button", {
    staticClass: "p-0 ml-2",
    attrs: {
      variant: "link",
      size: "sm"
    },
    on: {
      click: _vm.clearPayslipFile
    }
  }, [_c("i", {
    staticClass: "i-Close text-danger"
  }), _vm._v(" " + _vm._s(_vm.$t("Remove")) + "\n                      ")])], 1) : _vm._e()], 1)], 1) : _vm._e()] : _vm._e(), _vm._v(" "), _c("b-col", {
    staticClass: "mt-3",
    attrs: {
      md: "12"
    }
  }, [_c("b-form-group", {
    attrs: {
      label: _vm.$t("Note")
    }
  }, [_c("textarea", {
    directives: [{
      name: "model",
      rawName: "v-model",
      value: _vm.sale.notes,
      expression: "sale.notes"
    }],
    staticClass: "form-control",
    attrs: {
      rows: "4",
      placeholder: _vm.$t("Afewwords")
    },
    domProps: {
      value: _vm.sale.notes
    },
    on: {
      input: function input($event) {
        if ($event.target.composing) return;
        _vm.$set(_vm.sale, "notes", $event.target.value);
      }
    }
  })])], 1), _vm._v(" "), _c("b-col", {
    attrs: {
      md: "12"
    }
  }, [_c("b-form-group", [_c("b-button", {
    attrs: {
      variant: "primary",
      disabled: _vm.paymentProcessing
    },
    on: {
      click: _vm.Submit_Sale
    }
  }, [_vm._v(_vm._s(_vm.$t("submit")))]), _vm._v(" "), _vm.paymentProcessing ? _vm._m(0) : _vm._e()], 1)], 1)], 2)], 1)], 1)], 1)], 1)], 1) : _vm._e(), _vm._v(" "), _c("validation-observer", {
    ref: "Update_Detail"
  }, [_c("b-modal", {
    attrs: {
      "hide-footer": "",
      size: "lg",
      id: "form_Update_Detail",
      title: _vm.detail.name
    }
  }, [_c("b-form", {
    on: {
      submit: function submit($event) {
        $event.preventDefault();
        return _vm.submit_Update_Detail.apply(null, arguments);
      }
    }
  }, [_c("b-row", [_c("b-col", {
    attrs: {
      lg: "6",
      md: "6",
      sm: "12"
    }
  }, [_c("validation-provider", {
    attrs: {
      name: "Product Price",
      rules: {
        required: true,
        regex: /^\d*\.?\d*$/
      }
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function fn(validationContext) {
        return [_c("b-form-group", {
          attrs: {
            label: _vm.$t("ProductPrice") + " " + "*",
            id: "Price-input"
          }
        }, [_c("b-form-input", {
          attrs: {
            label: "Product Price",
            state: _vm.getValidationState(validationContext),
            "aria-describedby": "Price-feedback"
          },
          model: {
            value: _vm.detail.Unit_price,
            callback: function callback($$v) {
              _vm.$set(_vm.detail, "Unit_price", $$v);
            },
            expression: "detail.Unit_price"
          }
        }), _vm._v(" "), _c("b-form-invalid-feedback", {
          attrs: {
            id: "Price-feedback"
          }
        }, [_vm._v(_vm._s(validationContext.errors[0]))])], 1)];
      }
    }])
  })], 1), _vm._v(" "), _c("b-col", {
    attrs: {
      lg: "6",
      md: "6",
      sm: "12"
    }
  }, [_c("validation-provider", {
    attrs: {
      name: "Tax Method",
      rules: {
        required: true
      }
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function fn(_ref6) {
        var valid = _ref6.valid,
          errors = _ref6.errors;
        return _c("b-form-group", {
          attrs: {
            label: _vm.$t("TaxMethod") + " " + "*"
          }
        }, [_c("v-select", {
          "class": {
            "is-invalid": !!errors.length
          },
          attrs: {
            state: errors[0] ? false : valid ? true : null,
            reduce: function reduce(label) {
              return label.value;
            },
            placeholder: _vm.$t("Choose_Method"),
            options: [{
              label: "Exclusive",
              value: "1"
            }, {
              label: "Inclusive",
              value: "2"
            }]
          },
          model: {
            value: _vm.detail.tax_method,
            callback: function callback($$v) {
              _vm.$set(_vm.detail, "tax_method", $$v);
            },
            expression: "detail.tax_method"
          }
        }), _vm._v(" "), _c("b-form-invalid-feedback", [_vm._v(_vm._s(errors[0]))])], 1);
      }
    }])
  })], 1), _vm._v(" "), _c("b-col", {
    attrs: {
      lg: "6",
      md: "6",
      sm: "12"
    }
  }, [_c("validation-provider", {
    attrs: {
      name: "Order Tax",
      rules: {
        required: true,
        regex: /^\d*\.?\d*$/
      }
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function fn(validationContext) {
        return [_c("b-form-group", {
          attrs: {
            label: _vm.$t("OrderTax") + " " + "*"
          }
        }, [_c("b-input-group", {
          attrs: {
            append: "%"
          }
        }, [_c("b-form-input", {
          attrs: {
            label: "Order Tax",
            state: _vm.getValidationState(validationContext),
            "aria-describedby": "OrderTax-feedback"
          },
          model: {
            value: _vm.detail.tax_percent,
            callback: function callback($$v) {
              _vm.$set(_vm.detail, "tax_percent", $$v);
            },
            expression: "detail.tax_percent"
          }
        })], 1), _vm._v(" "), _c("b-form-invalid-feedback", {
          attrs: {
            id: "OrderTax-feedback"
          }
        }, [_vm._v(_vm._s(validationContext.errors[0]))])], 1)];
      }
    }])
  })], 1), _vm._v(" "), _c("b-col", {
    attrs: {
      lg: "6",
      md: "6",
      sm: "12"
    }
  }, [_c("validation-provider", {
    attrs: {
      name: "Discount Method",
      rules: {
        required: true
      }
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function fn(_ref7) {
        var valid = _ref7.valid,
          errors = _ref7.errors;
        return _c("b-form-group", {
          attrs: {
            label: _vm.$t("Discount_Method") + " " + "*"
          }
        }, [_c("v-select", {
          "class": {
            "is-invalid": !!errors.length
          },
          attrs: {
            reduce: function reduce(label) {
              return label.value;
            },
            placeholder: _vm.$t("Choose_Method"),
            state: errors[0] ? false : valid ? true : null,
            options: [{
              label: "Percent %",
              value: "1"
            }, {
              label: "Fixed",
              value: "2"
            }]
          },
          model: {
            value: _vm.detail.discount_Method,
            callback: function callback($$v) {
              _vm.$set(_vm.detail, "discount_Method", $$v);
            },
            expression: "detail.discount_Method"
          }
        }), _vm._v(" "), _c("b-form-invalid-feedback", [_vm._v(_vm._s(errors[0]))])], 1);
      }
    }])
  })], 1), _vm._v(" "), _c("b-col", {
    attrs: {
      lg: "6",
      md: "6",
      sm: "12"
    }
  }, [_c("validation-provider", {
    attrs: {
      name: "Discount Rate",
      rules: {
        required: true,
        regex: /^\d*\.?\d*$/
      }
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function fn(validationContext) {
        return [_c("b-form-group", {
          attrs: {
            label: _vm.$t("Discount") + " " + "*"
          }
        }, [_c("b-form-input", {
          attrs: {
            label: "Discount",
            state: _vm.getValidationState(validationContext),
            "aria-describedby": "Discount-feedback"
          },
          model: {
            value: _vm.detail.discount,
            callback: function callback($$v) {
              _vm.$set(_vm.detail, "discount", _vm._n($$v));
            },
            expression: "detail.discount"
          }
        }), _vm._v(" "), _c("b-form-invalid-feedback", {
          attrs: {
            id: "Discount-feedback"
          }
        }, [_vm._v(_vm._s(validationContext.errors[0]))])], 1)];
      }
    }])
  })], 1), _vm._v(" "), _c("b-col", {
    attrs: {
      lg: "6",
      md: "6",
      sm: "12"
    }
  }, [_c("validation-provider", {
    attrs: {
      name: "Unit Sale",
      rules: {
        required: true
      }
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function fn(_ref8) {
        var valid = _ref8.valid,
          errors = _ref8.errors;
        return _c("b-form-group", {
          attrs: {
            label: _vm.$t("UnitSale") + " " + "*"
          }
        }, [_c("v-select", {
          "class": {
            "is-invalid": !!errors.length
          },
          attrs: {
            state: errors[0] ? false : valid ? true : null,
            placeholder: _vm.$t("Choose_Unit_Sale"),
            reduce: function reduce(label) {
              return label.value;
            },
            options: _vm.units.map(function (units) {
              return {
                label: units.name,
                value: units.id
              };
            })
          },
          model: {
            value: _vm.detail.sale_unit_id,
            callback: function callback($$v) {
              _vm.$set(_vm.detail, "sale_unit_id", $$v);
            },
            expression: "detail.sale_unit_id"
          }
        }), _vm._v(" "), _c("b-form-invalid-feedback", [_vm._v(_vm._s(errors[0]))])], 1);
      }
    }])
  })], 1), _vm._v(" "), _c("b-col", {
    directives: [{
      name: "show",
      rawName: "v-show",
      value: _vm.detail.is_imei,
      expression: "detail.is_imei"
    }],
    attrs: {
      lg: "12",
      md: "12",
      sm: "12"
    }
  }, [_c("b-form-group", {
    attrs: {
      label: _vm.$t("Add_product_IMEI_Serial_number")
    }
  }, [_c("b-form-input", {
    attrs: {
      label: "Add_product_IMEI_Serial_number",
      placeholder: _vm.$t("Add_product_IMEI_Serial_number")
    },
    model: {
      value: _vm.detail.imei_number,
      callback: function callback($$v) {
        _vm.$set(_vm.detail, "imei_number", $$v);
      },
      expression: "detail.imei_number"
    }
  })], 1)], 1), _vm._v(" "), _c("b-col", {
    attrs: {
      md: "12"
    }
  }, [_c("b-form-group", [_c("b-button", {
    attrs: {
      variant: "primary",
      type: "submit",
      disabled: _vm.Submit_Processing_detail
    }
  }, [_vm._v(_vm._s(_vm.$t("submit")))]), _vm._v(" "), _vm.Submit_Processing_detail ? _vm._m(1) : _vm._e()], 1)], 1)], 1)], 1)], 1), _vm._v(" "), _c("b-modal", {
    attrs: {
      id: "packageRecipeModal",
      title: _vm.$t("PackageRecipe"),
      "ok-only": "",
      "ok-title": "$t('Close')",
      size: "lg"
    },
    model: {
      value: _vm.showPackageRecipe,
      callback: function callback($$v) {
        _vm.showPackageRecipe = $$v;
      },
      expression: "showPackageRecipe"
    }
  }, [_vm.product.package_recipes && _vm.product.package_recipes.length > 0 ? _c("div", [_c("h6", [_vm._v(_vm._s(_vm.$t("RecipeProducts")) + ":")]), _vm._v(" "), _c("table", {
    staticClass: "table table-bordered table-sm"
  }, [_c("thead", [_c("tr", [_c("th", [_vm._v(_vm._s(_vm.$t("Product")))]), _vm._v(" "), _c("th", [_vm._v(_vm._s(_vm.$t("Quantity")))])])]), _vm._v(" "), _c("tbody", _vm._l(_vm.product.package_recipes, function (recipe, index) {
    return _c("tr", {
      key: index
    }, [_c("td", [_vm._v(_vm._s(recipe.product_name) + " (" + _vm._s(recipe.product_code) + ")")]), _vm._v(" "), _c("td", [_vm._v(_vm._s(recipe.quantity))])]);
  }), 0)])]) : _vm._e()])], 1)], 1);
};
var staticRenderFns = [function () {
  var _vm = this,
    _c = _vm._self._c;
  return _c("div", {
    staticClass: "typo__p"
  }, [_c("div", {
    staticClass: "spinner sm spinner-primary mt-3"
  })]);
}, function () {
  var _vm = this,
    _c = _vm._self._c;
  return _c("div", {
    staticClass: "typo__p"
  }, [_c("div", {
    staticClass: "spinner sm spinner-primary mt-3"
  })]);
}];
render._withStripped = true;


/***/ },

/***/ "./node_modules/css-loader/dist/cjs.js??clonedRuleSet-8.use[1]!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/dist/cjs.js??clonedRuleSet-8.use[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./resources/src/components/common/EthiopianDatePicker.vue?vue&type=style&index=0&id=53a48b03&scoped=true&lang=css"
/*!*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??clonedRuleSet-8.use[1]!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/dist/cjs.js??clonedRuleSet-8.use[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./resources/src/components/common/EthiopianDatePicker.vue?vue&type=style&index=0&id=53a48b03&scoped=true&lang=css ***!
  \*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
(module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_0__);
// Imports

var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_0___default()(function(i){return i[1]});
// Module
___CSS_LOADER_EXPORT___.push([module.id, "\n.et-calendar-popup[data-v-53a48b03] {\n  position: absolute;\n  z-index: 1050;\n  margin-top: 4px;\n  min-width: 260px;\n}\n.et-calendar-grid[data-v-53a48b03] {\n  display: grid;\n  grid-template-columns: repeat(7, 1fr);\n  grid-auto-rows: 32px;\n  gap: 2px;\n}\n.et-calendar-cell[data-v-53a48b03] {\n  font-size: 0.75rem;\n}\n.et-calendar-header[data-v-53a48b03] {\n  font-weight: 600;\n}\n.et-calendar-day[data-v-53a48b03] {\n  padding: 0;\n}\n", ""]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ "./node_modules/css-loader/dist/runtime/api.js"
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
(module) {



/*
  MIT License http://www.opensource.org/licenses/mit-license.php
  Author Tobias Koppers @sokra
*/
// css base code, injected by the css-loader
// eslint-disable-next-line func-names
module.exports = function (cssWithMappingToString) {
  var list = []; // return the list of modules as css string

  list.toString = function toString() {
    return this.map(function (item) {
      var content = cssWithMappingToString(item);

      if (item[2]) {
        return "@media ".concat(item[2], " {").concat(content, "}");
      }

      return content;
    }).join("");
  }; // import a list of modules into the list
  // eslint-disable-next-line func-names


  list.i = function (modules, mediaQuery, dedupe) {
    if (typeof modules === "string") {
      // eslint-disable-next-line no-param-reassign
      modules = [[null, modules, ""]];
    }

    var alreadyImportedModules = {};

    if (dedupe) {
      for (var i = 0; i < this.length; i++) {
        // eslint-disable-next-line prefer-destructuring
        var id = this[i][0];

        if (id != null) {
          alreadyImportedModules[id] = true;
        }
      }
    }

    for (var _i = 0; _i < modules.length; _i++) {
      var item = [].concat(modules[_i]);

      if (dedupe && alreadyImportedModules[item[0]]) {
        // eslint-disable-next-line no-continue
        continue;
      }

      if (mediaQuery) {
        if (!item[2]) {
          item[2] = mediaQuery;
        } else {
          item[2] = "".concat(mediaQuery, " and ").concat(item[2]);
        }
      }

      list.push(item);
    }
  };

  return list;
};

/***/ },

/***/ "./node_modules/style-loader/dist/cjs.js!./node_modules/css-loader/dist/cjs.js??clonedRuleSet-8.use[1]!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/dist/cjs.js??clonedRuleSet-8.use[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./resources/src/components/common/EthiopianDatePicker.vue?vue&type=style&index=0&id=53a48b03&scoped=true&lang=css"
/*!*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/style-loader/dist/cjs.js!./node_modules/css-loader/dist/cjs.js??clonedRuleSet-8.use[1]!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/dist/cjs.js??clonedRuleSet-8.use[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./resources/src/components/common/EthiopianDatePicker.vue?vue&type=style&index=0&id=53a48b03&scoped=true&lang=css ***!
  \*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_clonedRuleSet_8_use_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_dist_cjs_js_clonedRuleSet_8_use_2_node_modules_vue_loader_lib_index_js_vue_loader_options_EthiopianDatePicker_vue_vue_type_style_index_0_id_53a48b03_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !!../../../../node_modules/css-loader/dist/cjs.js??clonedRuleSet-8.use[1]!../../../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../../../node_modules/postcss-loader/dist/cjs.js??clonedRuleSet-8.use[2]!../../../../node_modules/vue-loader/lib/index.js??vue-loader-options!./EthiopianDatePicker.vue?vue&type=style&index=0&id=53a48b03&scoped=true&lang=css */ "./node_modules/css-loader/dist/cjs.js??clonedRuleSet-8.use[1]!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/dist/cjs.js??clonedRuleSet-8.use[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./resources/src/components/common/EthiopianDatePicker.vue?vue&type=style&index=0&id=53a48b03&scoped=true&lang=css");

            

var options = {};

options.insert = "head";
options.singleton = false;

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_clonedRuleSet_8_use_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_dist_cjs_js_clonedRuleSet_8_use_2_node_modules_vue_loader_lib_index_js_vue_loader_options_EthiopianDatePicker_vue_vue_type_style_index_0_id_53a48b03_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_1__["default"], options);



/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_clonedRuleSet_8_use_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_dist_cjs_js_clonedRuleSet_8_use_2_node_modules_vue_loader_lib_index_js_vue_loader_options_EthiopianDatePicker_vue_vue_type_style_index_0_id_53a48b03_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_1__["default"].locals || {});

/***/ },

/***/ "./resources/src/components/common/EthiopianDatePicker.vue"
/*!*****************************************************************!*\
  !*** ./resources/src/components/common/EthiopianDatePicker.vue ***!
  \*****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _EthiopianDatePicker_vue_vue_type_template_id_53a48b03_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./EthiopianDatePicker.vue?vue&type=template&id=53a48b03&scoped=true */ "./resources/src/components/common/EthiopianDatePicker.vue?vue&type=template&id=53a48b03&scoped=true");
/* harmony import */ var _EthiopianDatePicker_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./EthiopianDatePicker.vue?vue&type=script&lang=js */ "./resources/src/components/common/EthiopianDatePicker.vue?vue&type=script&lang=js");
/* harmony import */ var _EthiopianDatePicker_vue_vue_type_style_index_0_id_53a48b03_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./EthiopianDatePicker.vue?vue&type=style&index=0&id=53a48b03&scoped=true&lang=css */ "./resources/src/components/common/EthiopianDatePicker.vue?vue&type=style&index=0&id=53a48b03&scoped=true&lang=css");
/* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");



;


/* normalize component */

var component = (0,_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _EthiopianDatePicker_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  _EthiopianDatePicker_vue_vue_type_template_id_53a48b03_scoped_true__WEBPACK_IMPORTED_MODULE_0__.render,
  _EthiopianDatePicker_vue_vue_type_template_id_53a48b03_scoped_true__WEBPACK_IMPORTED_MODULE_0__.staticRenderFns,
  false,
  null,
  "53a48b03",
  null
  
)

/* hot reload */
if (false) // removed by dead control flow
{ var api; }
component.options.__file = "resources/src/components/common/EthiopianDatePicker.vue"
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (component.exports);

/***/ },

/***/ "./resources/src/views/app/pages/sales/create_sale.vue"
/*!*************************************************************!*\
  !*** ./resources/src/views/app/pages/sales/create_sale.vue ***!
  \*************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _create_sale_vue_vue_type_template_id_e1ed42cc__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./create_sale.vue?vue&type=template&id=e1ed42cc */ "./resources/src/views/app/pages/sales/create_sale.vue?vue&type=template&id=e1ed42cc");
/* harmony import */ var _create_sale_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./create_sale.vue?vue&type=script&lang=js */ "./resources/src/views/app/pages/sales/create_sale.vue?vue&type=script&lang=js");
/* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../../../../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");





/* normalize component */
;
var component = (0,_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _create_sale_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  _create_sale_vue_vue_type_template_id_e1ed42cc__WEBPACK_IMPORTED_MODULE_0__.render,
  _create_sale_vue_vue_type_template_id_e1ed42cc__WEBPACK_IMPORTED_MODULE_0__.staticRenderFns,
  false,
  null,
  null,
  null
  
)

/* hot reload */
if (false) // removed by dead control flow
{ var api; }
component.options.__file = "resources/src/views/app/pages/sales/create_sale.vue"
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (component.exports);

/***/ },

/***/ "./resources/src/components/common/EthiopianDatePicker.vue?vue&type=script&lang=js"
/*!*****************************************************************************************!*\
  !*** ./resources/src/components/common/EthiopianDatePicker.vue?vue&type=script&lang=js ***!
  \*****************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_lib_index_js_vue_loader_options_EthiopianDatePicker_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../../node_modules/vue-loader/lib/index.js??vue-loader-options!./EthiopianDatePicker.vue?vue&type=script&lang=js */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./resources/src/components/common/EthiopianDatePicker.vue?vue&type=script&lang=js");
 /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_lib_index_js_vue_loader_options_EthiopianDatePicker_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ },

/***/ "./resources/src/views/app/pages/sales/create_sale.vue?vue&type=script&lang=js"
/*!*************************************************************************************!*\
  !*** ./resources/src/views/app/pages/sales/create_sale.vue?vue&type=script&lang=js ***!
  \*************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_lib_index_js_vue_loader_options_create_sale_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../../../../node_modules/vue-loader/lib/index.js??vue-loader-options!./create_sale.vue?vue&type=script&lang=js */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./resources/src/views/app/pages/sales/create_sale.vue?vue&type=script&lang=js");
 /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_lib_index_js_vue_loader_options_create_sale_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ },

/***/ "./resources/src/components/common/EthiopianDatePicker.vue?vue&type=template&id=53a48b03&scoped=true"
/*!***********************************************************************************************************!*\
  !*** ./resources/src/components/common/EthiopianDatePicker.vue?vue&type=template&id=53a48b03&scoped=true ***!
  \***********************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   render: () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_EthiopianDatePicker_vue_vue_type_template_id_53a48b03_scoped_true__WEBPACK_IMPORTED_MODULE_0__.render),
/* harmony export */   staticRenderFns: () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_EthiopianDatePicker_vue_vue_type_template_id_53a48b03_scoped_true__WEBPACK_IMPORTED_MODULE_0__.staticRenderFns)
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_EthiopianDatePicker_vue_vue_type_template_id_53a48b03_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../../node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!../../../../node_modules/vue-loader/lib/index.js??vue-loader-options!./EthiopianDatePicker.vue?vue&type=template&id=53a48b03&scoped=true */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./resources/src/components/common/EthiopianDatePicker.vue?vue&type=template&id=53a48b03&scoped=true");


/***/ },

/***/ "./resources/src/views/app/pages/sales/create_sale.vue?vue&type=template&id=e1ed42cc"
/*!*******************************************************************************************!*\
  !*** ./resources/src/views/app/pages/sales/create_sale.vue?vue&type=template&id=e1ed42cc ***!
  \*******************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   render: () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_create_sale_vue_vue_type_template_id_e1ed42cc__WEBPACK_IMPORTED_MODULE_0__.render),
/* harmony export */   staticRenderFns: () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_create_sale_vue_vue_type_template_id_e1ed42cc__WEBPACK_IMPORTED_MODULE_0__.staticRenderFns)
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_create_sale_vue_vue_type_template_id_e1ed42cc__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../../../../node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!../../../../../../node_modules/vue-loader/lib/index.js??vue-loader-options!./create_sale.vue?vue&type=template&id=e1ed42cc */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./resources/src/views/app/pages/sales/create_sale.vue?vue&type=template&id=e1ed42cc");


/***/ },

/***/ "./resources/src/components/common/EthiopianDatePicker.vue?vue&type=style&index=0&id=53a48b03&scoped=true&lang=css"
/*!*************************************************************************************************************************!*\
  !*** ./resources/src/components/common/EthiopianDatePicker.vue?vue&type=style&index=0&id=53a48b03&scoped=true&lang=css ***!
  \*************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_style_loader_dist_cjs_js_node_modules_css_loader_dist_cjs_js_clonedRuleSet_8_use_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_dist_cjs_js_clonedRuleSet_8_use_2_node_modules_vue_loader_lib_index_js_vue_loader_options_EthiopianDatePicker_vue_vue_type_style_index_0_id_53a48b03_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/style-loader/dist/cjs.js!../../../../node_modules/css-loader/dist/cjs.js??clonedRuleSet-8.use[1]!../../../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../../../node_modules/postcss-loader/dist/cjs.js??clonedRuleSet-8.use[2]!../../../../node_modules/vue-loader/lib/index.js??vue-loader-options!./EthiopianDatePicker.vue?vue&type=style&index=0&id=53a48b03&scoped=true&lang=css */ "./node_modules/style-loader/dist/cjs.js!./node_modules/css-loader/dist/cjs.js??clonedRuleSet-8.use[1]!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/dist/cjs.js??clonedRuleSet-8.use[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./resources/src/components/common/EthiopianDatePicker.vue?vue&type=style&index=0&id=53a48b03&scoped=true&lang=css");


/***/ },

/***/ "./node_modules/kenat/src/Kenat.js"
/*!*****************************************!*\
  !*** ./node_modules/kenat/src/Kenat.js ***!
  \*****************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Kenat: () => (/* binding */ Kenat)
/* harmony export */ });
/* harmony import */ var _conversions_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./conversions.js */ "./node_modules/kenat/src/conversions.js");
/* harmony import */ var _render_printMonthCalendarGrid_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./render/printMonthCalendarGrid.js */ "./node_modules/kenat/src/render/printMonthCalendarGrid.js");
/* harmony import */ var _constants_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./constants.js */ "./node_modules/kenat/src/constants.js");
/* harmony import */ var _Time_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Time.js */ "./node_modules/kenat/src/Time.js");
/* harmony import */ var _geezConverter_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./geezConverter.js */ "./node_modules/kenat/src/geezConverter.js");
/* harmony import */ var _bahireHasab_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./bahireHasab.js */ "./node_modules/kenat/src/bahireHasab.js");
/* harmony import */ var _MonthGrid_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./MonthGrid.js */ "./node_modules/kenat/src/MonthGrid.js");
/* harmony import */ var _holidays_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./holidays.js */ "./node_modules/kenat/src/holidays.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./utils.js */ "./node_modules/kenat/src/utils.js");
/* harmony import */ var _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./errors/errorHandler.js */ "./node_modules/kenat/src/errors/errorHandler.js");
/* harmony import */ var _formatting_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./formatting.js */ "./node_modules/kenat/src/formatting.js");
/* harmony import */ var _dayArithmetic_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./dayArithmetic.js */ "./node_modules/kenat/src/dayArithmetic.js");













/**
 * Kenat - Ethiopian Calendar Date Wrapper
 * 
 * A lightweight class to work with both Gregorian and Ethiopian calendars.
 * It wraps JavaScript's built-in `Date` object and converts Gregorian dates to Ethiopian equivalents.
 *
 */

class Kenat {
    /**
     * Constructs a Kenat instance.
     * Can be initialized with:
     * - An Ethiopian date string (e.g., '2016/1/1', '2016-1-1').
     * - An object with { year, month, day }.
     * - A native JavaScript Date object (will be converted from Gregorian).
     * - No arguments, for the current date.
     *
     * @param {string|Object|Date} [input] - The date input.
     * @param {Object} [timeObj] - An optional time object.
     * @throws {InvalidEthiopianDateError} If the provided Ethiopian date is invalid.
     * @throws {InvalidDateFormatError} If the provided date string format is invalid.
     * @throws {UnrecognizedInputError} If the input format is unrecognized.
     */
    constructor(input, timeObj = null) {
        let year, month, day;

        if (!input) {
            // Default to current Gregorian date -> Ethiopian
            const today = new Date();
            const ethiopianToday = (0,_conversions_js__WEBPACK_IMPORTED_MODULE_0__.toEC)(
                today.getFullYear(),
                today.getMonth() + 1,
                today.getDate()
            );
            year = ethiopianToday.year;
            month = ethiopianToday.month;
            day = ethiopianToday.day;
            // MODIFICATION: Use the Time class
            this.time = _Time_js__WEBPACK_IMPORTED_MODULE_3__.Time.fromGregorian(today.getHours(), today.getMinutes());

        } else if (input instanceof Date) {
            // Input is a JS Date object
            const ethiopianDate = (0,_conversions_js__WEBPACK_IMPORTED_MODULE_0__.toEC)(
                input.getFullYear(),
                input.getMonth() + 1,
                input.getDate()
            );
            year = ethiopianDate.year;
            month = ethiopianDate.month;
            day = ethiopianDate.day;
            // MODIFICATION: Use the Time class
            this.time = _Time_js__WEBPACK_IMPORTED_MODULE_3__.Time.fromGregorian(input.getHours(), input.getMinutes());

        } else if (typeof input === 'object' && input !== null && 'year' in input && 'month' in input && 'day' in input) {
            // Input is an object { year, month, day }
            year = input.year;
            month = input.month;
            day = input.day;
            // MODIFICATION: Create a Time instance
            const t = timeObj || { hour: 12, minute: 0, period: 'day' };
            this.time = new _Time_js__WEBPACK_IMPORTED_MODULE_3__.Time(t.hour, t.minute, t.period);
        } else if (typeof input === 'string') {
            const parts = input.split(/[-/]/).map(Number);
            if (parts.length === 3 && !parts.some(isNaN)) {
                [year, month, day] = parts;
            } else {
                throw new _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_9__.InvalidDateFormatError(input);
            }
            // MODIFICATION: Create a Time instance
            const t = timeObj || { hour: 12, minute: 0, period: 'day' };
            this.time = new _Time_js__WEBPACK_IMPORTED_MODULE_3__.Time(t.hour, t.minute, t.period);
        } else {
            throw new _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_9__.UnrecognizedInputError(input);
        }

        if (!(0,_utils_js__WEBPACK_IMPORTED_MODULE_8__.isValidEthiopianDate)(year, month, day)) {
            throw new _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_9__.InvalidEthiopianDateError(year, month, day);
        }

        this.ethiopian = { year, month, day };
    }

    /**
     * Creates and returns a new instance of the Kenat class representing the current moment.
     *
     * @returns {Kenat} A new Kenat instance set to the current date and time.
     */
    static now() {
        return new Kenat();
    }

    /**
     * Converts the current Ethiopian date stored in this.ethiopian to its Gregorian equivalent.
     *
     * @returns {{ year: number, month: number, day: number }} The Gregorian date corresponding to the Ethiopian date.
     */
    getGregorian() {
        const { year, month, day } = this.ethiopian;
        return (0,_conversions_js__WEBPACK_IMPORTED_MODULE_0__.toGC)(year, month, day);
    }

    /**
     * Returns the Ethiopian equivalent of the stored Gregorian date.
     * 
     * @returns {{ year: number, month: number, day: number }} An object representing the Ethiopian date.
     */
    getEthiopian() {
        return this.ethiopian;
    }

    /**
     * Sets the time and returns a new Kenat instance.
     * Supports method chaining.
     *
     * @param {number} hour - The hour value to set.
     * @param {number} minute - The minute value to set.
     * @param {string} period - The period of the day (e.g., 'day' or 'night').
     * @returns {Kenat} A new Kenat instance with the updated time.
     */
    setTime(hour, minute, period) {
        const newKenat = new Kenat(this.ethiopian);
        newKenat.time = new _Time_js__WEBPACK_IMPORTED_MODULE_3__.Time(hour, minute, period);
        return newKenat;
    }

    /**
     * Calculates and returns the Bahire Hasab values for the current instance's year.
     *
     * @returns {Object} An object containing all the calculated Bahire Hasab values
     * (ameteAlem, evangelist, wenber, metqi, nineveh, etc.).
     */
    getBahireHasab() {
        return (0,_bahireHasab_js__WEBPACK_IMPORTED_MODULE_5__.getBahireHasab)(this.ethiopian.year);
    }

    // Format Methods

    /**
     * Returns a string representation of the Ethiopian date and time.
     *
     * The format is: "Ethiopian: {year}-{month}-{day} {hh:mm period}".
     * If the time is not available, hour and minute are replaced with '??'.
     *
     * @returns {string} The formatted Ethiopian date and time string.
     */
    toString() {
        return (0,_formatting_js__WEBPACK_IMPORTED_MODULE_10__.formatWithTime)(this.ethiopian, this.time);
    }


    /**
     * Formats the Ethiopian date according to the specified options.
     *
     * @param {Object} [options={}] - Formatting options.
     * @param {string} [options.lang='amharic'] - Language to use for formatting ('amharic', 'english', etc.).
     * @param {boolean} [options.showWeekday=false] - Whether to include the weekday in the formatted string.
     * @param {boolean} [options.useGeez=false] - Whether to use Geez numerals (only applies if lang is 'amharic').
     * @param {boolean} [options.includeTime=false] - Whether to include the time in the formatted string.
     * @returns {string} The formatted Ethiopian date string.
     */
    format(options = {}) {
        const {
            lang = 'amharic',
            showWeekday = false,
            useGeez = false,
            includeTime = false
        } = options;

        if (showWeekday && includeTime) {
            return `${(0,_formatting_js__WEBPACK_IMPORTED_MODULE_10__.formatWithWeekday)(this.ethiopian, lang, useGeez)} ${this.time.format({ lang, useGeez })}`;
        }

        if (showWeekday) {
            return (0,_formatting_js__WEBPACK_IMPORTED_MODULE_10__.formatWithWeekday)(this.ethiopian, lang, useGeez);
        }

        if (includeTime) {
            return (0,_formatting_js__WEBPACK_IMPORTED_MODULE_10__.formatWithTime)(this.ethiopian, this.time, lang);
        }

        return useGeez && lang === 'amharic'
            ? (0,_formatting_js__WEBPACK_IMPORTED_MODULE_10__.formatInGeezAmharic)(this.ethiopian)
            : (0,_formatting_js__WEBPACK_IMPORTED_MODULE_10__.formatStandard)(this.ethiopian, lang);
    }

    /**
     * Formats the Ethiopian date in Geez numerals and Amharic month name.
     *
     * @returns {string} The formatted date string in the format: "{Amharic Month Name} {Geez Day} {Geez Year}".
     *
     * formatInGeezAmharic(); // "የካቲት ፲ ፳፻፲፭"
     */
    formatInGeezAmharic() {
        return (0,_formatting_js__WEBPACK_IMPORTED_MODULE_10__.formatInGeezAmharic)(this.ethiopian);
    }

    /**
     * Formats the Ethiopian date with weekday name.
     *
     * @param {'amharic'|'english'} [lang='amharic'] - Language for month and weekday names.
     * @param {boolean} [useGeez=false] - Whether to show numerals in Geez.
     * @returns {string} Formatted string with weekday, e.g. "ማክሰኞ, መስከረም ፳፩ ፳፻፲፯"
     */
    formatWithWeekday(lang = 'amharic', useGeez = false) {
        return (0,_formatting_js__WEBPACK_IMPORTED_MODULE_10__.formatWithWeekday)(this.ethiopian, lang, useGeez);
    }

    /**
     * Returns the Ethiopian date in "yyyy/mm/dd" short format.
     * @returns {string}
     */
    formatShort() {
        return (0,_formatting_js__WEBPACK_IMPORTED_MODULE_10__.formatShort)(this.ethiopian);
    }

    /**
     * Returns an ISO-style date string: "YYYY-MM-DD" or "YYYY-MM-DDTHH:mm".
     * @returns {string}
     */
    toISOString() {
        return (0,_formatting_js__WEBPACK_IMPORTED_MODULE_10__.toISODateString)(this.ethiopian, this.time);
    }

    /**
     * Checks if the current date is a holiday.
     * @param {Object} [options={}] - Options for language.
     * @param {string} [options.lang='amharic'] - The language for the holiday names and descriptions.
     * @returns {Array<Object>} An array of holiday objects for the current date, or an empty array if it's not a holiday.
     */
    isHoliday(options = {}) {
        const { lang = 'amharic' } = options;
        const { year, month, day } = this.ethiopian;

        // Get all holidays for the current month
        const holidaysInMonth = (0,_holidays_js__WEBPACK_IMPORTED_MODULE_7__.getHolidaysInMonth)(year, month, lang);

        // Filter to find holidays that fall on the current day
        const todaysHolidays = holidaysInMonth.filter(holiday => holiday.ethiopian.day === day);

        return todaysHolidays;
    }


    // format ends

    /**
     * Generates a calendar for a given Ethiopian month and year, mapping each Ethiopian date
     * to its corresponding Gregorian date and providing formatted display strings.
     *
     * @param {number} [year=this.ethiopian.year] - The Ethiopian year for the calendar.
     * @param {number} [month=this.ethiopian.month] - The Ethiopian month (1-13).
     * @param {boolean} [useGeez=false] - Whether to display dates in Geez numerals.
     * @returns {Array<Object>} An array of objects, each representing a day in the month with
     *   Ethiopian and Gregorian date information and display strings.
     */
    getMonthCalendar(year = this.ethiopian.year, month = this.ethiopian.month, useGeez = false) {
        const daysInMonth = (0,_utils_js__WEBPACK_IMPORTED_MODULE_8__.getEthiopianDaysInMonth)(year, month);
        const calendar = [];

        for (let day = 1; day <= daysInMonth; day++) {
            const ethDate = { year, month, day };
            const gregDate = (0,_conversions_js__WEBPACK_IMPORTED_MODULE_0__.toGC)(year, month, day);
            calendar.push({
                ethiopian: {
                    ...ethDate,
                    display: useGeez
                        ? `${_constants_js__WEBPACK_IMPORTED_MODULE_2__.monthNames.amharic[month - 1]} ${(0,_geezConverter_js__WEBPACK_IMPORTED_MODULE_4__.toGeez)(day)} ${(0,_geezConverter_js__WEBPACK_IMPORTED_MODULE_4__.toGeez)(year)}`
                        : `${_constants_js__WEBPACK_IMPORTED_MODULE_2__.monthNames.amharic[month - 1]} ${day} ${year}`
                },
                gregorian: {
                    ...gregDate,
                    display: `${gregDate.year}-${gregDate.month.toString().padStart(2, '0')}-${gregDate.day.toString().padStart(2, '0')}`
                }
            });
        }

        return calendar;
    }

    /**
     * Prints the calendar grid for the current Ethiopian month.
     *
     * @param {boolean} [useGeez=false] - If true, displays the calendar using Geez numerals.
     * @returns {void}
     */
    printThisMonth(useGeez = false) {
        const { year, month } = this.getEthiopian();
        const calendar = this.getMonthCalendar(year, month, useGeez);
        (0,_render_printMonthCalendarGrid_js__WEBPACK_IMPORTED_MODULE_1__.printMonthCalendarGrid)(year, month, calendar, useGeez);
    }


    static getMonthCalendar(year, month, options = {}) {
        const { useGeez = false, weekdayLang = 'amharic', weekStart = 0, holidayFilter = null, mode = "public" } = options;

        const monthGrid = _MonthGrid_js__WEBPACK_IMPORTED_MODULE_6__.MonthGrid.create({
            year,
            month,
            useGeez,
            weekdayLang,
            weekStart,
            holidayFilter,
            mode
        });

        return {
            month,
            monthName: monthGrid.monthName,
            year: monthGrid.year,
            headers: monthGrid.headers,
            days: monthGrid.days
        };
    }


    /**
     * Generates a full-year calendar as an array of month objects for the specified year.
     *
     * @param {number} year - The year for which to generate the calendar.
     * @param {Object} [options={}] - Optional configuration for calendar generation.
     * @param {boolean} [options.useGeez=false] - Whether to use the Geez calendar system.
     * @param {string} [options.weekdayLang='amharic'] - Language for weekday names (e.g., 'amharic').
     * @param {number} [options.weekStart=0] - The starting day of the week (0 = Sunday, 1 = Monday, etc.).
     * @param {function|null} [options.holidayFilter=null] - Optional filter function for holidays.
     * @returns {Array<Object>} An array of 13 month objects, each containing:
     *   - {number} month: The month number (1-13).
     *   - {string} monthName: The name of the month.
     *   - {number} year: The year of the month.
     *   - {Array<string>} headers: The headers for the days of the week.
     *   - {Array<Array<Object>>} days: The grid of day objects for the month.
     */
    static getYearCalendar(year, options = {}) {
        const { useGeez = false, weekdayLang = 'amharic', weekStart = 0, holidayFilter = null } = options;
        const fullYear = [];

        for (let month = 1; month <= 13; month++) {
            const monthGrid = _MonthGrid_js__WEBPACK_IMPORTED_MODULE_6__.MonthGrid.create({
                year,
                month,
                useGeez,
                weekdayLang,
                weekStart,
                holidayFilter // Pass filter to MonthGrid
            });

            fullYear.push({
                month,
                monthName: monthGrid.monthName,
                year: monthGrid.year,
                headers: monthGrid.headers,
                days: monthGrid.days
            });
        }

        return fullYear;
    }

    /**
    * Generates an array of Kenat instances for a given date range.
    * @param {Kenat} startDate - The start of the range.
    * @param {Kenat} endDate - The end of the range.
    * @returns {Kenat[]} An array of Kenat objects.
    * @throws {InvalidInputTypeError} If start or end dates are not Kenat instances.
    */
    static generateDateRange(startDate, endDate) {
        if (!(startDate instanceof Kenat)) {
            throw new _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_9__.InvalidInputTypeError('generateDateRange', 'startDate', 'Kenat instance', startDate);
        }

        if (!(endDate instanceof Kenat)) {
            throw new _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_9__.InvalidInputTypeError('generateDateRange', 'endDate', 'Kenat instance', endDate);
        }

        const range = [];
        let currentDate = startDate;

        if (startDate.isAfter(endDate)) {
            return [];
        }

        while (currentDate.isBefore(endDate) || currentDate.isSameDay(endDate)) {
            range.push(currentDate);
            currentDate = currentDate.addDays(1);
        }

        return range;
    }

    // Arithmetic methods start here

    /**
     * Adds a specified amount of time to the current date.
     * Supports method chaining for fluent API.
     *
     * @param {number} amount - The amount to add.
     * @param {string} unit - The unit of time ('days', 'months', 'years').
     * @returns {Kenat} A new Kenat instance representing the updated date.
     */
    add(amount, unit) {
        if (typeof amount !== 'number') {
            throw new Error('Amount must be a number');
        }

        let newDate;
        switch (unit) {
            case 'days':
                newDate = (0,_dayArithmetic_js__WEBPACK_IMPORTED_MODULE_11__.addDays)(this.ethiopian, amount);
                break;
            case 'months':
                newDate = (0,_dayArithmetic_js__WEBPACK_IMPORTED_MODULE_11__.addMonths)(this.ethiopian, amount);
                break;
            case 'years':
                newDate = (0,_dayArithmetic_js__WEBPACK_IMPORTED_MODULE_11__.addYears)(this.ethiopian, amount);
                break;
            default:
                throw new Error(`Invalid unit: ${unit}. Use 'days', 'months', or 'years'`);
        }

        // Create new Kenat instance with preserved time
        const newKenat = new Kenat(newDate);
        if (this.time) {
            newKenat.time = this.time;
        }
        return newKenat;
    }

    /**
     * Subtracts a specified amount of time from the current date.
     * Supports method chaining for fluent API.
     *
     * @param {number} amount - The amount to subtract.
     * @param {string} unit - The unit of time ('days', 'months', 'years').
     * @returns {Kenat} A new Kenat instance representing the updated date.
     */
    subtract(amount, unit) {
        return this.add(-amount, unit);
    }

    /**
     * Adds a specified number of days to the current Ethiopian date.
     * Maintains backward compatibility.
     *
     * @param {number} days - The number of days to add.
     * @returns {Kenat} A new Kenat instance representing the updated date.
     */
    addDays(days) {
        return this.add(days, 'days');
    }

    /**
     * Returns a new Kenat instance with the date advanced by the specified number of months.
     * Maintains backward compatibility.
     *
     * @param {number} months - The number of months to add to the current date.
     * @returns {Kenat} A new Kenat instance representing the updated date.
     */
    addMonths(months) {
        return this.add(months, 'months');
    }

    /**
     * Returns a new Kenat instance with the year increased by the specified number of years.
     * Maintains backward compatibility.
     *
     * @param {number} years - The number of years to add to the current date.
     * @returns {Kenat} A new Kenat instance representing the updated date.
     */
    addYears(years) {
        return this.add(years, 'years');
    }

    /**
     * Calculates the difference in days between this object's Ethiopian date and another object's Ethiopian date.
     *
     * @param {Object} other - An object with a `getEthiopian` method that returns an Ethiopian date.
     * @returns {number} The number of days difference between the two Ethiopian dates.
     */
    diffInDays(other) {
        return (0,_dayArithmetic_js__WEBPACK_IMPORTED_MODULE_11__.diffInDays)(this.ethiopian, other.getEthiopian());
    }

    /**
     * Calculates the difference in months between this instance's Ethiopian date and another Ethiopian date.
     *
     * @param {Object} other - An object with a `getEthiopian` method that returns an Ethiopian date.
     * @returns {number} The number of months difference between the two Ethiopian dates.
     */
    diffInMonths(other) {
        return (0,_dayArithmetic_js__WEBPACK_IMPORTED_MODULE_11__.diffInMonths)(this.ethiopian, other.getEthiopian());
    }

    /**
     * Calculates the difference in years between this instance's Ethiopian date and another.
     *
     * @param {Object} other - An object with a getEthiopian() method returning an Ethiopian date.
     * @returns {number} The number of years difference between the two Ethiopian dates.
     */
    diffInYears(other) {
        return (0,_dayArithmetic_js__WEBPACK_IMPORTED_MODULE_11__.diffInYears)(this.ethiopian, other.getEthiopian());
    }

    // Arithmetic methods end here


    // Time Methods
    getCurrentTime() {
        const now = new Date();
        const hour = now.getHours();
        const minute = now.getMinutes();
        return _Time_js__WEBPACK_IMPORTED_MODULE_3__.Time.fromGregorian(hour, minute);
    }


    /**
     * Checks if the current Kenat instance's date is before another Kenat instance's date.
     * @param {Kenat} other - The other Kenat instance to compare against.
     * @returns {boolean} True if the current date is before the other date.
     */
    isBefore(other) {
        return this.diffInDays(other) < 0;
    }

    /**
     * Checks if the current Kenat instance's date is after another Kenat instance's date.
     * @param {Kenat} other - The other Kenat instance to compare against.
     * @returns {boolean} True if the current date is after the other date.
     */
    isAfter(other) {
        return this.diffInDays(other) > 0;
    }

    /**
     * Checks if the current Kenat instance's date is the same as another Kenat instance's date.
     * @param {Kenat} other - The other Kenat instance to compare against.
     * @returns {boolean} True if the dates are the same.
     */
    isSameDay(other) {
        const otherEth = other.getEthiopian();
        return this.ethiopian.year === otherEth.year &&
            this.ethiopian.month === otherEth.month &&
            this.ethiopian.day === otherEth.day;
    }

    /**
     * Returns a new Kenat instance set to the start of the specified unit.
     * Supports method chaining.
     *
     * @param {string} unit - The unit ('day', 'month', 'year').
     * @returns {Kenat} A new Kenat instance.
     */
    startOf(unit) {
        switch (unit) {
            case 'day':
                // Start of day is the same date with time reset to 00:00
                const startOfDay = new Kenat(`${this.ethiopian.year}/${this.ethiopian.month}/${this.ethiopian.day}`);
                startOfDay.time = new _Time_js__WEBPACK_IMPORTED_MODULE_3__.Time(12, 0, 'day'); // 6:00 AM Gregorian
                return startOfDay;
            case 'month':
                const startOfMonth = new Kenat(`${this.ethiopian.year}/${this.ethiopian.month}/1`);
                if (this.time) {
                    startOfMonth.time = this.time;
                }
                return startOfMonth;
            case 'year':
                const startOfYear = new Kenat(`${this.ethiopian.year}/1/1`);
                if (this.time) {
                    startOfYear.time = this.time;
                }
                return startOfYear;
            default:
                throw new Error(`Invalid unit: ${unit}. Use 'day', 'month', or 'year'`);
        }
    }

    /**
     * Returns a new Kenat instance set to the end of the specified unit.
     * Supports method chaining.
     *
     * @param {string} unit - The unit ('day', 'month', 'year').
     * @returns {Kenat} A new Kenat instance.
     */
    endOf(unit) {
        switch (unit) {
            case 'day':
                // End of day is the same date with time set to 23:59
                const endOfDay = new Kenat(`${this.ethiopian.year}/${this.ethiopian.month}/${this.ethiopian.day}`);
                endOfDay.time = new _Time_js__WEBPACK_IMPORTED_MODULE_3__.Time(12, 0, 'night'); // 6:00 PM Gregorian
                return endOfDay;
            case 'month':
                const lastDay = (0,_utils_js__WEBPACK_IMPORTED_MODULE_8__.getEthiopianDaysInMonth)(this.ethiopian.year, this.ethiopian.month);
                const endOfMonth = new Kenat(`${this.ethiopian.year}/${this.ethiopian.month}/${lastDay}`);
                if (this.time) {
                    endOfMonth.time = this.time;
                }
                return endOfMonth;
            case 'year':
                const endOfYear = new Kenat(`${this.ethiopian.year}/13/5`); // Last day of Pagume
                if (this.time) {
                    endOfYear.time = this.time;
                }
                return endOfYear;
            default:
                throw new Error(`Invalid unit: ${unit}. Use 'day', 'month', or 'year'`);
        }
    }

    /**
     * Returns a new Kenat instance set to the first day of the current month.
     * Maintains backward compatibility.
     * @returns {Kenat} A new Kenat instance.
     */
    startOfMonth() {
        return this.startOf('month');
    }

    /**
     * Returns a new Kenat instance set to the last day of the current month.
     * Maintains backward compatibility.
     * @returns {Kenat} A new Kenat instance.
     */
    endOfMonth() {
        return this.endOf('month');
    }

    /**
     * Checks if the current Ethiopian year is a leap year.
     * @returns {boolean} True if it is a leap year.
     */
    isLeapYear() {
        return (0,_utils_js__WEBPACK_IMPORTED_MODULE_8__.isEthiopianLeapYear)(this.ethiopian.year);
    }

    /**
     * Returns the weekday number for the current date.
     * @returns {number} The day of the week (0 for Sunday, 6 for Saturday).
     */
    weekday() {
        return (0,_utils_js__WEBPACK_IMPORTED_MODULE_8__.getWeekday)(this.ethiopian);
    }

    // --- Distance helpers ---
    /**
     * Returns a breakdown of distance from this date to another date.
     * @param {Kenat|{year:number,month:number,day:number}|string|Date} other - target date
     * @param {{units?: ('years'|'months'|'days')[], output?: 'object'|'string', lang?: 'english'|'amharic'}} [options]
     * @returns {Object|string}
     */
    distanceTo(other, options = {}) {
        const target = Kenat._coerceToKenat(other);
        const breakdown = (0,_dayArithmetic_js__WEBPACK_IMPORTED_MODULE_11__.diffBreakdown)(target.getEthiopian(), this.getEthiopian(), { units: options.units || ['years', 'months', 'days'] });
        if ((options.output || 'object') === 'string') {
            return Kenat.formatDistance(breakdown, options);
        }
        return breakdown;
    }

    /**
     * Returns a breakdown of distance from today to this date.
     */
    distanceFromToday(options = {}) {
        const today = new Kenat();
        return today.distanceTo(this, options);
    }

    /**
     * Returns distance from today to the specified holiday occurrence.
     * @param {string} holidayKey
     * @param {{direction?: 'auto'|'future'|'past', units?: ('years'|'months'|'days')[], output?: 'object'|'string', lang?: 'english'|'amharic'}} [options]
     */
    static distanceToHoliday(holidayKey, options = {}) {
        const today = new Kenat();
        const next = Kenat._getHolidayOccurrence(holidayKey, today.getEthiopian(), 'next');
        const prev = Kenat._getHolidayOccurrence(holidayKey, today.getEthiopian(), 'prev');
        const direction = options.direction || 'auto';

        let target = next;
        if (direction === 'past') target = prev;
        if (direction === 'auto') {
            const dNext = Math.abs((0,_dayArithmetic_js__WEBPACK_IMPORTED_MODULE_11__.diffInDays)(next.getEthiopian(), today.getEthiopian()));
            const dPrev = Math.abs((0,_dayArithmetic_js__WEBPACK_IMPORTED_MODULE_11__.diffInDays)(prev.getEthiopian(), today.getEthiopian()));
            target = dNext <= dPrev ? next : prev;
        }

        return today.distanceTo(target, options);
    }

    /**
     * Formats a breakdown result to human string like "1 year 2 months 5 days".
     */
    static formatDistance(breakdown, options = {}) {
        const lang = options.lang || 'english';
        const parts = [];
        const units = options.units || ['years', 'months', 'days'];
        const labelsEn = { years: 'year', months: 'month', days: 'day' };
        const labelsAm = { years: 'ዓመት', months: 'ወር', days: 'ቀን' };
        const labels = lang === 'amharic' ? labelsAm : labelsEn;
        const plural = (n, k) => lang === 'amharic' ? labels[k] : (n === 1 ? labels[k] : labels[k] + 's');
        if (units.includes('years') && typeof breakdown.years === 'number') parts.push(`${breakdown.years} ${plural(breakdown.years, 'years')}`);
        if (units.includes('months') && typeof breakdown.months === 'number') parts.push(`${breakdown.months} ${plural(breakdown.months, 'months')}`);
        if (units.includes('days') && typeof breakdown.days === 'number') parts.push(`${breakdown.days} ${plural(breakdown.days, 'days')}`);
        const base = parts.length ? parts.join(' ') : `0 ${plural(0, units[units.length - 1])}`;
        if (lang === 'amharic') {
            return `${base}`;
        }
        return base;
    }

    // --- internal helpers ---
    static _coerceToKenat(input) {
        if (input instanceof Kenat) return input;
        if (input instanceof Date) return new Kenat(input);
        if (typeof input === 'string') return new Kenat(input);
        if (input && typeof input === 'object' && 'year' in input && 'month' in input && 'day' in input) return new Kenat(input);
        throw new Error('Unsupported date input');
    }

    static _getHolidayOccurrence(holidayKey, refEth, which) {
        const thisYear = (0,_holidays_js__WEBPACK_IMPORTED_MODULE_7__.getHoliday)(holidayKey, refEth.year);
        const prevYear = (0,_holidays_js__WEBPACK_IMPORTED_MODULE_7__.getHoliday)(holidayKey, refEth.year - 1);
        const nextYear = (0,_holidays_js__WEBPACK_IMPORTED_MODULE_7__.getHoliday)(holidayKey, refEth.year + 1);
        const candidates = [thisYear, prevYear, nextYear].filter(Boolean).map(h => new Kenat(h.ethiopian));
        const ref = new Kenat(refEth);
        const sorted = candidates.sort((a, b) => (0,_dayArithmetic_js__WEBPACK_IMPORTED_MODULE_11__.diffInDays)(a.getEthiopian(), ref.getEthiopian()) - (0,_dayArithmetic_js__WEBPACK_IMPORTED_MODULE_11__.diffInDays)(b.getEthiopian(), ref.getEthiopian()));
        if (which === 'prev') {
            const past = candidates.filter(c => (0,_dayArithmetic_js__WEBPACK_IMPORTED_MODULE_11__.diffInDays)(c.getEthiopian(), ref.getEthiopian()) <= 0).sort((a, b) => Math.abs((0,_dayArithmetic_js__WEBPACK_IMPORTED_MODULE_11__.diffInDays)(b.getEthiopian(), ref.getEthiopian())) - Math.abs((0,_dayArithmetic_js__WEBPACK_IMPORTED_MODULE_11__.diffInDays)(a.getEthiopian(), ref.getEthiopian())));
            return past[0] || sorted[0];
        }
        const future = candidates.filter(c => (0,_dayArithmetic_js__WEBPACK_IMPORTED_MODULE_11__.diffInDays)(c.getEthiopian(), ref.getEthiopian()) >= 0).sort((a, b) => Math.abs((0,_dayArithmetic_js__WEBPACK_IMPORTED_MODULE_11__.diffInDays)(a.getEthiopian(), ref.getEthiopian())) - Math.abs((0,_dayArithmetic_js__WEBPACK_IMPORTED_MODULE_11__.diffInDays)(b.getEthiopian(), ref.getEthiopian())));
        return future[0] || sorted[0];
    }
}

/***/ },

/***/ "./node_modules/kenat/src/MonthGrid.js"
/*!*********************************************!*\
  !*** ./node_modules/kenat/src/MonthGrid.js ***!
  \*********************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MonthGrid: () => (/* binding */ MonthGrid)
/* harmony export */ });
/* harmony import */ var _Kenat_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Kenat.js */ "./node_modules/kenat/src/Kenat.js");
/* harmony import */ var _holidays_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./holidays.js */ "./node_modules/kenat/src/holidays.js");
/* harmony import */ var _geezConverter_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./geezConverter.js */ "./node_modules/kenat/src/geezConverter.js");
/* harmony import */ var _nigs_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./nigs.js */ "./node_modules/kenat/src/nigs.js");
/* harmony import */ var _constants_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./constants.js */ "./node_modules/kenat/src/constants.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./utils.js */ "./node_modules/kenat/src/utils.js");
/* harmony import */ var _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./errors/errorHandler.js */ "./node_modules/kenat/src/errors/errorHandler.js");








class MonthGrid {
  constructor(config = {}) {
    this._validateConfig(config);
    const current = _Kenat_js__WEBPACK_IMPORTED_MODULE_0__.Kenat.now().getEthiopian();
    this.year = config.year ?? current.year;
    this.month = config.month ?? current.month;
    this.weekStart = config.weekStart ?? 1;
    this.useGeez = config.useGeez ?? false;
    this.weekdayLang = config.weekdayLang ?? 'amharic';
    this.holidayFilter = config.holidayFilter ?? null;
    this.mode = config.mode ?? null;
    this.showAllSaints = config.showAllSaints ?? false;
  }

  _validateConfig(config) {
    const { year, month, weekStart, weekdayLang } = config;
    if ((year !== undefined && month === undefined) || (year === undefined && month !== undefined)) {
      throw new _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_6__.InvalidGridConfigError('If providing year or month, both must be provided.');
    }
    if (year !== undefined) (0,_utils_js__WEBPACK_IMPORTED_MODULE_5__.validateNumericInputs)('MonthGrid.constructor', { year });
    if (month !== undefined) (0,_utils_js__WEBPACK_IMPORTED_MODULE_5__.validateNumericInputs)('MonthGrid.constructor', { month });
    if (weekStart !== undefined) {
      (0,_utils_js__WEBPACK_IMPORTED_MODULE_5__.validateNumericInputs)('MonthGrid.constructor', { weekStart });
      if (weekStart < 0 || weekStart > 6) {
        throw new _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_6__.InvalidGridConfigError(`Invalid weekStart value: ${weekStart}. Must be between 0 and 6.`);
      }
    }
    if (weekdayLang !== undefined) {
      if (typeof weekdayLang !== 'string' || !Object.keys(_constants_js__WEBPACK_IMPORTED_MODULE_4__.daysOfWeek).includes(weekdayLang)) {
        throw new _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_6__.InvalidGridConfigError(`Invalid weekdayLang: "${weekdayLang}". Must be one of [${Object.keys(_constants_js__WEBPACK_IMPORTED_MODULE_4__.daysOfWeek).join(', ')}].`);
      }
    }
  }

  static create(config = {}) {
    const instance = new MonthGrid(config);
    return instance.generate();
  }

  generate() {
    const rawDays = this._getRawDays();
    const holidays = this._getFilteredHolidays();
    const saints = this._getSaintsMap();
    const paddedDays = this._mergeDays(rawDays, holidays, saints);
    const headers = this._getWeekdayHeaders();
    const monthName = this._getLocalizedMonthName();
    const yearLabel = this._getLocalizedYear();

    return {
      headers,
      days: paddedDays,
      year: yearLabel,
      month: this.month,
      monthName,
      up: () => this.up().generate(),
      down: () => this.down().generate()
    };
  }

  _getRawDays() {
    const base = new _Kenat_js__WEBPACK_IMPORTED_MODULE_0__.Kenat(`${this.year}/${this.month}/1`);
    return base.getMonthCalendar(this.year, this.month, this.useGeez);
  }

  _getFilteredHolidays() {
    let filter = this.holidayFilter;
    if (this.mode === 'christian') filter = [_constants_js__WEBPACK_IMPORTED_MODULE_4__.HolidayTags.CHRISTIAN];
    if (this.mode === 'muslim') filter = [_constants_js__WEBPACK_IMPORTED_MODULE_4__.HolidayTags.MUSLIM];
    if (this.mode === 'public') filter = [_constants_js__WEBPACK_IMPORTED_MODULE_4__.HolidayTags.PUBLIC];
    return (0,_holidays_js__WEBPACK_IMPORTED_MODULE_1__.getHolidaysInMonth)(this.year, this.month, {
      lang: this.weekdayLang,
      filter
    });
  }

  _getSaintsMap() {
    if (this.mode !== 'christian') return {};
    const map = {};

    Object.entries(_nigs_js__WEBPACK_IMPORTED_MODULE_3__.orthodoxMonthlydays).forEach(([saintKey, saint]) => {
      if (saint.events) {
        // This is a nested saint object with multiple events
        const nigsEvent = saint.events.find(event =>
          Array.isArray(event.negs) ? event.negs.includes(this.month) : event.negs === this.month
        );

        if (nigsEvent) {
          // It's a major feast ("Nigs") month, so show the specific event
          const day = saint.recuringDate;
          if (!map[day]) map[day] = [];
          map[day].push({
            key: nigsEvent.key,
            name: saint.name[this.weekdayLang] || saint.name.english,
            description: nigsEvent.description[this.weekdayLang] || nigsEvent.description.english,
            isNigs: true,
            tags: [_constants_js__WEBPACK_IMPORTED_MODULE_4__.HolidayTags.RELIGIOUS, _constants_js__WEBPACK_IMPORTED_MODULE_4__.HolidayTags.CHRISTIAN, 'NIGS']
          });
        } else if (this.showAllSaints && saint.defaultDescription) {
          // It's NOT a major feast month, but the user wants to see all saints. Show the generic commemoration.
          const day = saint.recuringDate;
          if (!map[day]) map[day] = [];
          map[day].push({
            key: saintKey, // Use the parent key for the generic event
            name: saint.name[this.weekdayLang] || saint.name.english,
            description: saint.defaultDescription[this.weekdayLang] || saint.defaultDescription.english,
            isNigs: false,
            tags: [_constants_js__WEBPACK_IMPORTED_MODULE_4__.HolidayTags.RELIGIOUS, _constants_js__WEBPACK_IMPORTED_MODULE_4__.HolidayTags.CHRISTIAN, 'SAINT_DAY']
          });
        }
      } else {
        // This is a flat (single-event) saint object
        const isNigs = Array.isArray(saint.negs) ? saint.negs.includes(this.month) : saint.negs === this.month;
        if (isNigs || this.showAllSaints) {
          const day = saint.recuringDate;
          if (!map[day]) map[day] = [];
          map[day].push({
            key: saint.key,
            name: saint.name[this.weekdayLang] || saint.name.english,
            description: saint.description[this.weekdayLang] || saint.description.english,
            isNigs,
            tags: [_constants_js__WEBPACK_IMPORTED_MODULE_4__.HolidayTags.RELIGIOUS, _constants_js__WEBPACK_IMPORTED_MODULE_4__.HolidayTags.CHRISTIAN, isNigs ? 'NIGS' : 'SAINT_DAY']
          });
        }
      }
    });
    return map;
  }

  _mergeDays(rawDays, holidaysList, saintsMap) {
    const today = _Kenat_js__WEBPACK_IMPORTED_MODULE_0__.Kenat.now().getEthiopian();
    const labels = _constants_js__WEBPACK_IMPORTED_MODULE_4__.daysOfWeek[this.weekdayLang] || _constants_js__WEBPACK_IMPORTED_MODULE_4__.daysOfWeek.amharic;
    const monthLabels = _constants_js__WEBPACK_IMPORTED_MODULE_4__.monthNames[this.weekdayLang] || _constants_js__WEBPACK_IMPORTED_MODULE_4__.monthNames.amharic;
    const holidayMap = {};
    holidaysList.forEach(h => {
      const key = `${h.ethiopian.year}-${h.ethiopian.month}-${h.ethiopian.day}`;
      if (!holidayMap[key]) holidayMap[key] = [];
      holidayMap[key].push(h);
    });

    const mapped = rawDays.map(day => {
      const eth = day.ethiopian;
      const greg = day.gregorian;
      const weekday = (0,_utils_js__WEBPACK_IMPORTED_MODULE_5__.getWeekday)(eth);
      const key = `${eth.year}-${eth.month}-${eth.day}`;
      let holidays = holidayMap[key] || [];

      if (this.mode === 'christian') {
        holidays = holidays.concat(saintsMap[eth.day] || []);
      }

      if (this.mode === 'muslim' && weekday === 5) {
        const j = _constants_js__WEBPACK_IMPORTED_MODULE_4__.holidayInfo.jummah;
        holidays.push({
          key: 'jummah',
          name: j.name[this.weekdayLang] || j.name.english,
          description: j.description[this.weekdayLang] || j.description.english,
          tags: [_constants_js__WEBPACK_IMPORTED_MODULE_4__.HolidayTags.RELIGIOUS, _constants_js__WEBPACK_IMPORTED_MODULE_4__.HolidayTags.MUSLIM]
        });
      }

      return {
        ethiopian: {
          year: this.useGeez ? (0,_geezConverter_js__WEBPACK_IMPORTED_MODULE_2__.toGeez)(eth.year) : eth.year,
          month: this.useGeez ? monthLabels[eth.month - 1] : eth.month,
          day: this.useGeez ? (0,_geezConverter_js__WEBPACK_IMPORTED_MODULE_2__.toGeez)(eth.day) : eth.day
        },
        gregorian: greg,
        weekday,
        weekdayName: labels[weekday],
        isToday: eth.year === today.year && eth.month === today.month && eth.day === today.day,
        holidays
      };
    });

    const offset = ((mapped.length > 0 ? mapped[0].weekday : (new Date(this.year, this.month - 1, 1).getDay())) - this.weekStart + 7) % 7;
    return Array(offset).fill(null).concat(mapped);
  }

  _getWeekdayHeaders() {
    const labels = _constants_js__WEBPACK_IMPORTED_MODULE_4__.daysOfWeek[this.weekdayLang] || _constants_js__WEBPACK_IMPORTED_MODULE_4__.daysOfWeek.amharic;
    return labels.slice(this.weekStart).concat(labels.slice(0, this.weekStart));
  }

  _getLocalizedMonthName() {
    return (_constants_js__WEBPACK_IMPORTED_MODULE_4__.monthNames[this.weekdayLang] || _constants_js__WEBPACK_IMPORTED_MODULE_4__.monthNames.amharic)[this.month - 1];
  }

  _getLocalizedYear() {
    return this.useGeez ? (0,_geezConverter_js__WEBPACK_IMPORTED_MODULE_2__.toGeez)(this.year) : this.year;
  }

  up() {
    if (this.month === 13) {
      this.month = 1;
      this.year++;
    } else {
      this.month++;
    }
    return this;
  }

  down() {
    if (this.month === 1) {
      this.month = 13;
      this.year--;
    } else {
      this.month--;
    }
    return this;
  }
}


/***/ },

/***/ "./node_modules/kenat/src/Time.js"
/*!****************************************!*\
  !*** ./node_modules/kenat/src/Time.js ***!
  \****************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Time: () => (/* binding */ Time)
/* harmony export */ });
/* harmony import */ var _geezConverter_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./geezConverter.js */ "./node_modules/kenat/src/geezConverter.js");
/* harmony import */ var _constants_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./constants.js */ "./node_modules/kenat/src/constants.js");
/* harmony import */ var _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./errors/errorHandler.js */ "./node_modules/kenat/src/errors/errorHandler.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./utils.js */ "./node_modules/kenat/src/utils.js");





class Time {
    /**
     * Constructs a Time instance representing an Ethiopian time.
     * @param {number} hour - The Ethiopian hour (1-12).
     * @param {number} [minute=0] - The minute (0-59).
     * @param {string} [period='day'] - The period ('day' or 'night').
     * @throws {InvalidTimeError} If any time component is invalid.
     */
    constructor(hour, minute = 0, period = 'day') {
        (0,_utils_js__WEBPACK_IMPORTED_MODULE_3__.validateNumericInputs)('Time.constructor', { hour, minute });

        if (hour < 1 || hour > 12) {
            throw new _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_2__.InvalidTimeError(`Invalid Ethiopian hour: ${hour}. Must be between 1 and 12.`);
        }
        if (minute < 0 || minute > 59) {
            throw new _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_2__.InvalidTimeError(`Invalid minute: ${minute}. Must be between 0 and 59.`);
        }
        if (period !== 'day' && period !== 'night') {
            throw new _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_2__.InvalidTimeError(`Invalid period: "${period}". Must be 'day' or 'night'.`);
        }

        this.hour = hour;
        this.minute = minute;
        this.period = period;
    }

    /**
     * Creates a Time instance from a Gregorian 24-hour time.
     * @param {number} hour - The Gregorian hour (0-23).
     * @param {number} [minute=0] - The minute (0-59).
     * @returns {Time} A new Time instance.
     * @throws {InvalidTimeError} If the Gregorian time is invalid.
     */
    static fromGregorian(hour, minute = 0) {
        (0,_utils_js__WEBPACK_IMPORTED_MODULE_3__.validateNumericInputs)('Time.fromGregorian', { hour, minute });

        if (hour < 0 || hour > 23) {
            throw new _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_2__.InvalidTimeError(`Invalid Gregorian hour: ${hour}. Must be between 0 and 23.`);
        }
        if (minute < 0 || minute > 59) {
            throw new _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_2__.InvalidTimeError(`Invalid minute: ${minute}. Must be between 0 and 59.`);
        }

        // Normalize Gregorian hour to an Ethiopian base (where 6 AM is 0)
        let tempHour = hour - 6;
        if (tempHour < 0) {
            tempHour += 24;
        }

        const period = (tempHour < 12) ? 'day' : 'night';
        let ethHour = tempHour % 12;
        ethHour = (ethHour === 0) ? 12 : ethHour;

        return new Time(ethHour, minute, period);
    }

    /**
     * Converts the Ethiopian time to Gregorian 24-hour format.
     * @returns {{hour: number, minute: number}}
     */
    toGregorian() {
        // Convert Ethiopian 1-12 hour to a 0-11 offset, where 12 o'clock is 0.
        let gregHour = this.hour % 12;

        if (this.period === 'day') {
            gregHour += 6;
        } else { // 'night'
            gregHour += 18;
        }

        // Handle the 24-hour wrap-around (e.g., 6 night becomes 24, which should be 0)
        gregHour = gregHour % 24;

        return { hour: gregHour, minute: this.minute };
    }


    /**
     * Creates a `Time` object from a string representation.
     *
     * This static method parses a time string, which can include hours, minutes, and an optional period (day/night).
     * It supports both Arabic numerals (e.g., "1", "30") and Ethiopic numerals (e.g., "፩", "፴") for hours and minutes,
     * assuming a `toArabic` utility function is available to convert Ethiopic numerals to Arabic numbers.
     *
     * The time string must contain a colon (`:`) separating the hour and minute.
     *
     * @static
     * @param {string} timeString - The string representation of the time.
     *   Expected formats:
     *   - "HH:MM" (e.g., "6:30", "፮:፴")
     *   - "HH:MM period" (e.g., "6:30 night", "፮:፴ ማታ")
     *   Where:
     *     - HH: Hour (Arabic or Ethiopic numeral).
     *     - MM: Minute (Arabic or Ethiopic numeral).
     *     - period: Optional. Case-insensitive. Recognized values are "night" or "ማታ".
     *       If the period is omitted, or if a third part is present but not recognized as "night" or "ማታ",
     *       the time is assumed to be in the 'day' period.
     *
     * @returns {Time} A new `Time` object representing the parsed time.
     *
     * @throws {InvalidTimeError} If the `timeString` is:
     *   - Not a string or an empty string.
     *   - Missing the colon (`:`) separator.
     *   - Formatted incorrectly (e.g., not enough parts after splitting).
     *   - Contains non-numeric values for hour or minute that cannot be parsed into numbers
     *     (neither as Arabic nor as Ethiopic numerals via `toArabic`).
     *
     */
    static fromString(timeString) {
        if (typeof timeString !== 'string' || timeString.trim() === '') {
            throw new _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_2__.InvalidTimeError(`Input must be a non-empty string, but received "${timeString}".`);
        }

        if (!timeString.includes(':')) {
            throw new _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_2__.InvalidTimeError(`Invalid time string format: "${timeString}". Time must include a colon ':' separator.`);
        }

        const parseNumber = (str) => {
            const arabicNum = parseInt(str, 10);
            if (!isNaN(arabicNum)) {
                return arabicNum;
            }
            try {
                return (0,_geezConverter_js__WEBPACK_IMPORTED_MODULE_0__.toArabic)(str);
            } catch (e) {
                return NaN;
            }
        };

        const parts = timeString.split(/[:\s]+/).filter(p => p);

        if (parts.length < 2) {
            throw new _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_2__.InvalidTimeError(`Invalid time string format: "${timeString}".`);
        }

        const hour = parseNumber(parts[0]);
        const minute = parseNumber(parts[1]);

        if (isNaN(hour) || isNaN(minute)) {
            throw new _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_2__.InvalidTimeError(`Invalid number in time string: "${timeString}"`);
        }

        let period = 'day';
        if (parts.length > 2) {
            const periodStr = parts[2].toLowerCase();
            if (periodStr === 'night' || periodStr === 'ማታ') {
                period = 'night';
            }
        }
        return new Time(hour, minute, period);
    }

    // Time Artimatic
    /**
     * Adds a duration to the current time.
     * @param {{hours?: number, minutes?: number}} duration - Object with hours and/or minutes to add.
     * @returns {Time} A new Time instance with the added duration.
     */
    add(duration) {
        if (typeof duration !== 'object' || duration === null) {
            throw new _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_2__.InvalidTimeError('Duration must be an object.');
        }
        const { hours = 0, minutes = 0 } = duration;
        (0,_utils_js__WEBPACK_IMPORTED_MODULE_3__.validateNumericInputs)('Time.add', { hours, minutes });

        const greg = this.toGregorian();
        let totalMinutes = greg.hour * 60 + greg.minute + hours * 60 + minutes;
        totalMinutes = ((totalMinutes % 1440) + 1440) % 1440; // Normalize to a 24-hour cycle

        const newHour = Math.floor(totalMinutes / 60);
        const newMinute = totalMinutes % 60;

        return Time.fromGregorian(newHour, newMinute);
    }

    /**
     * Subtracts a duration from the current time.
     * @param {{hours?: number, minutes?: number}} duration - Object with hours and/or minutes to subtract.
     * @returns {Time} A new Time instance with the subtracted duration.
     */
    subtract(duration) {
        if (typeof duration !== 'object' || duration === null) {
            throw new _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_2__.InvalidTimeError('Duration must be an object.');
        }
        const { hours = 0, minutes = 0 } = duration;

        return this.add({ hours: -hours, minutes: -minutes });
    }

    /**
     * Calculates the difference between this time and another.
     * @param {Time} otherTime - Another Time instance to compare against.
     * @returns {{hours: number, minutes: number}} An object with the absolute difference.
     */
    diff(otherTime) {
        if (!(otherTime instanceof Time)) {
            throw new _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_2__.InvalidTimeError('Can only compare with another Time instance.');
        }
        const t1 = this.toGregorian();
        const t2 = otherTime.toGregorian();
        const totalMinutes1 = t1.hour * 60 + t1.minute;
        const totalMinutes2 = t2.hour * 60 + t2.minute;

        let diff = Math.abs(totalMinutes1 - totalMinutes2);

        // Time wraps in a 24h cycle, so find the shortest path
        if (diff > 720) diff = 1440 - diff;

        return {
            hours: Math.floor(diff / 60),
            minutes: diff % 60,
        };
    }

    /**
     * Formats the time as a string.
     * @param {Object} [options] - Formatting options.
     * @param {string} [options.lang] - The language for the period label. Defaults to 'english' if useGeez is false, otherwise 'amharic'.
     * @param {boolean} [options.useGeez=true] - Whether to use Ge'ez numerals.
     * @param {boolean} [options.showPeriodLabel=true] - Whether to show the period label.
     * @param {boolean} [options.zeroAsDash=true] - Whether to represent zero minutes as a dash.
     * @returns {string} The formatted time string.
     */
    format(options = {}) {
        // If useGeez is explicitly false, the default language should be English.
        const defaultLang = options.useGeez === false ? 'english' : 'amharic';
        const { lang = defaultLang, useGeez = true, showPeriodLabel = true, zeroAsDash = true } = options;

        const formatNum = (num) => {
            if (useGeez) return (0,_geezConverter_js__WEBPACK_IMPORTED_MODULE_0__.toGeez)(num);
            return num.toString().padStart(2, '0');
        };

        const hourStr = formatNum(this.hour);

        let minuteStr;
        if (zeroAsDash && this.minute === 0) {
            minuteStr = '_';
        } else {
            minuteStr = useGeez ? (0,_geezConverter_js__WEBPACK_IMPORTED_MODULE_0__.toGeez)(this.minute) : this.minute.toString().padStart(2, '0');
        }

        let periodLabel = '';
        if (showPeriodLabel) {
            if (lang === 'english') {
                // Use English labels for the period
                periodLabel = this.period; // 'day' or 'night'
            } else {
                // Default to Amharic labels from constants
                const amharicLabels = { day: 'ጠዋት', night: 'ማታ' };
                periodLabel = amharicLabels[this.period];
            }
        }

        const label = periodLabel ? ` ${periodLabel}` : '';
        return `${hourStr}:${minuteStr}${label}`;
    }
}


/***/ },

/***/ "./node_modules/kenat/src/bahireHasab.js"
/*!***********************************************!*\
  !*** ./node_modules/kenat/src/bahireHasab.js ***!
  \***********************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   getBahireHasab: () => (/* binding */ getBahireHasab),
/* harmony export */   getMovableHoliday: () => (/* binding */ getMovableHoliday)
/* harmony export */ });
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./utils.js */ "./node_modules/kenat/src/utils.js");
/* harmony import */ var _dayArithmetic_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./dayArithmetic.js */ "./node_modules/kenat/src/dayArithmetic.js");
/* harmony import */ var _conversions_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./conversions.js */ "./node_modules/kenat/src/conversions.js");
/* harmony import */ var _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./errors/errorHandler.js */ "./node_modules/kenat/src/errors/errorHandler.js");
/* harmony import */ var _constants_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./constants.js */ "./node_modules/kenat/src/constants.js");






/**
 * Calculates all Bahire Hasab values for a given Ethiopian year, including all movable feasts.
 *
 * @param {number} ethiopianYear - The Ethiopian year to calculate for.
 * @param {Object} [options={}] - Options for language.
 * @param {string} [options.lang='amharic'] - The language for names.
 * @returns {Object} An object containing all the calculated Bahire Hasab values.
 */
function getBahireHasab(ethiopianYear, options = {}) {
    (0,_utils_js__WEBPACK_IMPORTED_MODULE_0__.validateNumericInputs)('getBahireHasab', { ethiopianYear });
    const { lang = 'amharic' } = options;

    const base = _calculateBahireHasabBase(ethiopianYear);

    const evangelistRemainder = base.ameteAlem % 4;
    const evangelistName = _constants_js__WEBPACK_IMPORTED_MODULE_4__.evangelistNames[lang]?.[evangelistRemainder] || _constants_js__WEBPACK_IMPORTED_MODULE_4__.evangelistNames.english[evangelistRemainder];

    const tinteQemer = (base.ameteAlem + base.meteneRabiet) % 7;
    const weekdayIndex = (tinteQemer + 1) % 7; 
    const newYearWeekday = _constants_js__WEBPACK_IMPORTED_MODULE_4__.daysOfWeek[lang]?.[weekdayIndex] || _constants_js__WEBPACK_IMPORTED_MODULE_4__.daysOfWeek.english[weekdayIndex];
    
    const movableFeasts = {};
    const tewsakToKeyMap = Object.entries(_constants_js__WEBPACK_IMPORTED_MODULE_4__.keyToTewsakMap).reduce((acc, [key, val]) => {
        acc[val] = key; return acc;
    }, {});

    Object.keys(_constants_js__WEBPACK_IMPORTED_MODULE_4__.movableHolidayTewsak).forEach(tewsakKey => {
        const holidayKey = tewsakToKeyMap[tewsakKey];
        if (holidayKey) {
            const date = (0,_dayArithmetic_js__WEBPACK_IMPORTED_MODULE_1__.addDays)(base.ninevehDate, _constants_js__WEBPACK_IMPORTED_MODULE_4__.movableHolidayTewsak[tewsakKey]);
            const info = _constants_js__WEBPACK_IMPORTED_MODULE_4__.holidayInfo[holidayKey];
            const rules = _constants_js__WEBPACK_IMPORTED_MODULE_4__.movableHolidays[holidayKey];

            movableFeasts[holidayKey] = {
                key: holidayKey,
                tags: rules.tags,
                movable: true,
                name: info?.name?.[lang] || info?.name?.english,
                description: info?.description?.[lang] || info?.description?.english,
                ethiopian: date,
                gregorian: (0,_conversions_js__WEBPACK_IMPORTED_MODULE_2__.toGC)(date.year, date.month, date.day)
            };
        }
    });

    return {
        ameteAlem: base.ameteAlem,
        meteneRabiet: base.meteneRabiet,
        evangelist: { name: evangelistName, remainder: evangelistRemainder },
        newYear: { dayName: newYearWeekday, tinteQemer: tinteQemer },
        medeb: base.medeb,
        wenber: base.wenber,
        abektie: base.abektie,
        metqi: base.metqi,
        bealeMetqi: { date: base.bealeMetqiDate, weekday: base.bealeMetqiWeekday },
        mebajaHamer: base.mebajaHamer,
        nineveh: base.ninevehDate,
        movableFeasts
    };
}


/**
 * Calculates the date of a movable holiday for a given year.
 * This is now a pure date calculator that returns a simple date object,
 * ensuring backward compatibility with existing tests.
 *
 * @param {'ABIY_TSOME'|'TINSAYE'|'ERGET'|...} holidayKey - The key of the holiday from movableHolidayTewsak.
 * @param {number} ethiopianYear - The Ethiopian year.
 * @returns {Object} An Ethiopian date object { year, month, day }.
 */
function getMovableHoliday(holidayKey, ethiopianYear) {
    (0,_utils_js__WEBPACK_IMPORTED_MODULE_0__.validateNumericInputs)('getMovableHoliday', { ethiopianYear });

    const tewsak = _constants_js__WEBPACK_IMPORTED_MODULE_4__.movableHolidayTewsak[holidayKey];
    if (tewsak === undefined) {
        throw new _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_3__.UnknownHolidayError(holidayKey);
    }
    
    const { ninevehDate } = _calculateBahireHasabBase(ethiopianYear);

    return (0,_dayArithmetic_js__WEBPACK_IMPORTED_MODULE_1__.addDays)(ninevehDate, tewsak);
}


/**
 * Calculates and returns all base values for the Bahire Hasab system for a given Ethiopian year.
 * This helper is the single source of truth for the core computational logic.
 *
 * @param {number} ethiopianYear - The Ethiopian year for which to perform the calculations.
 * @returns {{
 * ameteAlem: number,
 * meteneRabiet: number,
 * medeb: number,
 * wenber: number,
 * abektie: number,
 * metqi: number,
 * bealeMetqiDate: { year: number, month: number, day: number },
 * bealeMetqiWeekday: string,
 * mebajaHamer: number,
 * ninevehDate: { year: number, month: number, day: number }
 * }} An object containing all core calculated values.
 */
function _calculateBahireHasabBase(ethiopianYear) {
    const ameteAlem = 5500 + ethiopianYear;
    const meteneRabiet = Math.floor(ameteAlem / 4);
    const medeb = ameteAlem % 19;
    const wenber = medeb === 0 ? 18 : medeb - 1;
    const abektie = (wenber * 11) % 30;
    const metqi = (wenber * 19) % 30;

    const bealeMetqiMonth = metqi > 14 ? 1 : 2;
    const bealeMetqiDay = metqi;
    const bealeMetqiDate = { year: ethiopianYear, month: bealeMetqiMonth, day: bealeMetqiDay };
    
    const bealeMetqiWeekday = _constants_js__WEBPACK_IMPORTED_MODULE_4__.daysOfWeek.english[(0,_utils_js__WEBPACK_IMPORTED_MODULE_0__.getWeekday)(bealeMetqiDate)];
    const tewsak = _constants_js__WEBPACK_IMPORTED_MODULE_4__.tewsakMap[bealeMetqiWeekday];
    const mebajaHamerSum = bealeMetqiDay + tewsak;
    const mebajaHamer = mebajaHamerSum > 30 ? mebajaHamerSum % 30 : mebajaHamerSum;

    let ninevehMonth = metqi > 14 ? 5 : 6;
    if (mebajaHamerSum > 30) ninevehMonth++;
    const ninevehDate = { year: ethiopianYear, month: ninevehMonth, day: mebajaHamer };

    return {
        ameteAlem,
        meteneRabiet,
        medeb,
        wenber,
        abektie,
        metqi,
        bealeMetqiDate,
        bealeMetqiWeekday,
        mebajaHamer,
        ninevehDate,
    };
}

/***/ },

/***/ "./node_modules/kenat/src/constants.js"
/*!*********************************************!*\
  !*** ./node_modules/kenat/src/constants.js ***!
  \*********************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FastingKeys: () => (/* binding */ FastingKeys),
/* harmony export */   HolidayNames: () => (/* binding */ HolidayNames),
/* harmony export */   HolidayTags: () => (/* binding */ HolidayTags),
/* harmony export */   PERIOD_LABELS: () => (/* binding */ PERIOD_LABELS),
/* harmony export */   daysOfWeek: () => (/* binding */ daysOfWeek),
/* harmony export */   evangelistNames: () => (/* binding */ evangelistNames),
/* harmony export */   fastingInfo: () => (/* binding */ fastingInfo),
/* harmony export */   holidayInfo: () => (/* binding */ holidayInfo),
/* harmony export */   keyToTewsakMap: () => (/* binding */ keyToTewsakMap),
/* harmony export */   monthNames: () => (/* binding */ monthNames),
/* harmony export */   movableHolidayTewsak: () => (/* binding */ movableHolidayTewsak),
/* harmony export */   movableHolidays: () => (/* binding */ movableHolidays),
/* harmony export */   tewsakMap: () => (/* binding */ tewsakMap)
/* harmony export */ });
const monthNames = {
  english: [
    "Meskerem",
    "Tikimt",
    "Hidar",
    "Tahsas",
    "Tir",
    "Yekatit",
    "Megabit",
    "Miazia",
    "Ginbot",
    "Sene",
    "Hamle",
    "Nehase",
    "Pagume",
  ],
  amharic: [
    "መስከረም",
    "ጥቅምት",
    "ህዳር",
    "ታህሳስ",
    "ጥር",
    "የካቲት",
    "መጋቢት",
    "ሚያዝያ",
    "ግንቦት",
    "ሰኔ",
    "ሀምሌ",
    "ነሐሴ",
    "ጳጉሜ",
  ],
  gregorian: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ],
};

const daysOfWeek = {
  english: [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ],
  amharic: ["እሑድ", "ሰኞ", "ማክሰኞ", "ረቡዕ", "ሐሙስ", "ዓርብ", "ቅዳሜ"],
};

const HolidayTags = {
  PUBLIC: "public",
  RELIGIOUS: "religious",
  CHRISTIAN: "christian",
  MUSLIM: "muslim",
  STATE: "state",
  CULTURAL: "cultural",
  OTHER: "other",
};

const keyToTewsakMap = {
  nineveh: "NINEVEH",
  abiyTsome: "ABIY_TSOME",
  debreZeit: "DEBRE_ZEIT",
  hosanna: "HOSANNA",
  siklet: "SIKLET",
  fasika: "TINSAYE",
  rikbeKahnat: "RIKBE_KAHNAT",
  erget: "ERGET",
  paraclete: "PARACLETE",
  tsomeHawaryat: "TSOME_HAWARYAT",
  tsomeDihnet: "TSOME_DIHENET",
};

const PERIOD_LABELS = {
  day: "ጠዋት",
  night: "ማታ",
};

// Renamed from holidayNames and restructured for i18n
const holidayInfo = {
  enkutatash: {
    name: { amharic: "እንቁጣጣሽ", english: "Ethiopian New Year (Enkutatash)" },
    description: {
      amharic: "የኢትዮጵያ አዲስ ዓመት መጀመሪያ፤ የዝናብ ወቅት ማብቃቱን እና ዳግም መታደስን ያመለክታል።",
      english:
        "Marks the start of the Ethiopian year; symbolizes renewal and the end of the rainy season.",
    },
  },
  meskel: {
    name: { amharic: "መስቀል", english: "Finding of the True Cross (Meskel)" },
    description: {
      amharic: "በ4ኛው መቶ ክፍለ ዘመን በንግሥት እሌኒ አማካኝነት የጌታችን መስቀል መገኘቱን ያከብራል።",
      english:
        "Commemorates the discovery of the True Cross by Empress Helena in the 4th century.",
    },
  },
  beherbehereseb: {
    name: {
      amharic: "የብሔር ብሔረሰቦች ቀን",
      english: "Nations, Nationalities, and Peoples' Day",
    },
    description: {
      amharic:
        "የኢትዮጵያ ብሔር ብሔረሰቦችን ልዩነት የሚያከብር፣ እኩል መብታቸውን የሚያረጋግጥ እና በባህልና ቋንቋ አንድነትን የሚያጠናክር በዓል ነው።",
      english:
        "Acknowledges and celebrates the diversity of Ethiopia's ethnic groups, affirming their equal rights and fostering unity.",
    },
  },
  gena: {
    name: { amharic: "ገና", english: "Ethiopian Christmas (Genna)" },
    description: {
      amharic: "የኢየሱስ ክርስቶስን ልደት የሚያከብር የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን በዓል።",
      english:
        "Ethiopian Orthodox Christmas celebrating the birth of Jesus Christ.",
    },
  },
  timket: {
    name: { amharic: "ጥምቀት", english: "Ethiopian Epiphany (Timket)" },
    description: {
      amharic: "የኢየሱስ ክርስቶስን በዮርዳኖስ ወንዝ መጠመቁን ያከብራል።",
      english: "Commemorates the baptism of Jesus in the Jordan River.",
    },
  },
  martyrsDay: {
    name: { amharic: "የሰማዕታት ቀን", english: "Martyrs' Day" },
    description: {
      amharic: "ለኢትዮጵያ ነፃነትና ክብር ሕይወታቸውን የሠዉ ሰማዕታትን ያስባል።",
      english:
        "Honors those who sacrificed their lives for Ethiopia’s freedom and independence.",
    },
  },
  adwa: {
    name: { amharic: "የአድዋ ድል በዓል", english: "Victory of Adwa" },
    description: {
      amharic: "በ1896 ዓ.ም. ኢትዮጵያ በጣሊያን ቅኝ ገዥዎች ላይ የተቀዳጀችውን ድል ያከብራል።",
      english: "Celebrates Ethiopia’s victory over Italian colonizers in 1896.",
    },
  },
  labour: {
    name: { amharic: "የሰራተኞች ቀን", english: "International Labour Day" },
    description: {
      amharic: "ዓለም አቀፍ የሠራተኞችና የሥራ መብቶች ቀን ነው።",
      english: "A global celebration of workers and labor rights.",
    },
  },
  patriots: {
    name: { amharic: "የአርበኞች ቀን", english: "Patriots' Victory Day" },
    description: {
      amharic: "የጣሊያን ወረራን የተቋቋሙ ኢትዮጵያውያን አርበኞችን ድል ያስባል።",
      english:
        "Honors Ethiopian resistance fighters who defeated Italian occupation.",
    },
  },
  nineveh: {
    name: { amharic: "ጾመ ነነዌ", english: "Fast of Nineveh" },
    description: {
      amharic: "የነነዌ ሰዎች ንስሐ መግባታቸውን የሚያስታውስ የሦስት ቀን ጾም ነው።",
      english:
        "A three-day fast commemorating the repentance of the people of Nineveh.",
    },
  },
  abiyTsome: {
    name: { amharic: "ዐቢይ ጾም", english: "Great Lent" },
    description: {
      amharic: "ከፋሲካ በፊት የሚጾም የ55 ቀናት የጾም ወቅት ነው።",
      english: "The Great Lent, a 55-day fasting period before Easter.",
    },
  },
  debreZeit: {
    name: { amharic: "ደብረ ዘይት", english: "Mid-Lent Sunday" },
    description: {
      amharic: "ኢየሱስ በደብረ ዘይት ተራራ ያስተማረውን ትምህርት የሚያስታውስ የዐቢይ ጾም አጋማሽ እሑድ።",
      english:
        "Mid-Lent Sunday, commemorating Jesus's sermon on the Mount of Olives.",
    },
  },
  hosanna: {
    name: { amharic: "ሆሳዕና", english: "Palm Sunday" },
    description: {
      amharic: "ኢየሱስ በክብር ወደ ኢየሩሳሌም መግባቱን የሚያስታውስ በዓል።",
      english:
        "Palm Sunday, commemorating Jesus's triumphal entry into Jerusalem.",
    },
  },
  siklet: {
    name: { amharic: "ስቅለት", english: "Good Friday" },
    description: {
      amharic: "የኢየሱስ ክርስቶስን ስቅለት የሚያስታውስ ነው።",
      english: "Marks the crucifixion of Jesus Christ.",
    },
  },
  fasika: {
    name: { amharic: "ፋሲካ", english: "Ethiopian Easter" },
    description: {
      amharic:
        "የኢየሱስ ክርስቶስን ከሙታን መነሣት ያከብራል። በኢትዮጵያ ውስጥ ካሉ ክርስቲያናዊ በዓላት አንዱና ዋነኛው ነው።",
      english:
        "Celebrates the resurrection of Jesus Christ. One of the most important Christian holidays in Ethiopia.",
    },
  },
  rikbeKahnat: {
    name: { amharic: "ርክበ ካህናት", english: "Meeting of the Priests" },
    description: {
      amharic: "ከፋሲካ 24 ቀናት በኋላ የሚከበር የካህናት መሰባሰብ በዓል ነው።",
      english: "The Meeting of the Priests, 24 days after Easter.",
    },
  },
  erget: {
    name: { amharic: "ዕርገት", english: "Ascension" },
    description: {
      amharic: "ከፋሲካ 40 ቀናት በኋላ ኢየሱስ ወደ ሰማይ ማረጉን ያከብራል።",
      english: "The Ascension of Jesus into heaven, 40 days after Easter.",
    },
  },
  paraclete: {
    name: { amharic: "ጰራቅሊጦስ", english: "Pentecost" },
    description: {
      amharic: "መንፈስ ቅዱስ በሐዋርያት ላይ መውረዱን የሚያከብር በዓል፣ ከፋሲካ 50 ቀናት በኋላ።",
      english:
        "Pentecost, celebrating the descent of the Holy Spirit upon the Apostles, 50 days after Easter.",
    },
  },
  tsomeHawaryat: {
    name: { amharic: "ጾመ ሐዋርያት", english: "Apostles' Fast" },
    description: {
      amharic: "ከጰራቅሊጦስ ማግስት የሚጀምር የሐዋርያት ጾም ነው።",
      english:
        "The Fast of the Apostles, which begins the day after Pentecost.",
    },
  },
  tsomeDihnet: {
    name: { amharic: "ጾመ ድኅነት", english: "Fast of Salvation" },
    description: {
      amharic: "በየሳምንቱ ረቡዕ እና ዓርብ የሚጾም የድኅነት ጾም ነው።",
      english: "The Fast of Salvation, observed on Wednesdays and Fridays.",
    },
  },
  eidFitr: {
    name: { amharic: "ዒድ አል ፈጥር", english: "Eid al-Fitr" },
    description: {
      amharic: "የረመዳን ጾም ወር መገባደድን የሚያመለክት በዓል።",
      english: "Marks the end of Ramadan, the month of fasting for Muslims.",
    },
  },
  eidAdha: {
    name: { amharic: "ዒድ አል አድሐ", english: "Eid al-Adha" },
    description: {
      amharic: "አብርሃም ለእግዚአብሔር በመታዘዝ ልጁን ለመሠዋት ፈቃደኝነቱን የሚያስታውስ በዓል።",
      english:
        "Commemorates Abraham’s willingness to sacrifice his son as an act of obedience to God.",
    },
  },
  moulid: {
    name: { amharic: "መውሊድ", english: "Birth of the Prophet" },
    description: {
      amharic: "የነቢዩ ሙሐመድን የልደት በዓል ያከብራል።",
      english: "Celebrates the birthday of the Prophet Mohammed.",
    },
  },

  jummah: {
    name: { amharic: "ጁምዓ", english: "Jummah" },
    description: {
      amharic: "ሳምንታዊ የሙስሊሞች የጋራ ስግደት።",
      english: "The weekly Muslim congregational prayer."
    }
  }
};

// Stable keys for holidays to avoid hardcoded strings in user code
const HolidayNames = Object.freeze(
  Object.keys(holidayInfo).reduce((acc, key) => {
    acc[key] = key;
    return acc;
  }, {})
);

// Bahire Hasab related constants
const evangelistNames = {
  english: { 1: "Matthew", 2: "Mark", 3: "Luke", 0: "John" },
  amharic: { 1: "ማቴዎስ", 2: "ማርቆስ", 3: "ሉቃስ", 0: "ዮሐንስ" },
};

const tewsakMap = {
  Sunday: 7,
  Monday: 6,
  Tuesday: 5,
  Wednesday: 4,
  Thursday: 3,
  Friday: 2,
  Saturday: 8,
};

const movableHolidayTewsak = {
  NINEVEH: 0,
  ABIY_TSOME: 14,
  DEBRE_ZEIT: 41,
  HOSANNA: 62,
  SIKLET: 67,
  TINSAYE: 69,
  RIKBE_KAHNAT: 93,
  ERGET: 108,
  PARACLETE: 118,
  TSOME_HAWARYAT: 119,
  TSOME_DIHENET: 121,
};

const movableHolidays = {
  nineveh: { tags: [HolidayTags.RELIGIOUS, HolidayTags.CHRISTIAN] },
  abiyTsome: { tags: [HolidayTags.RELIGIOUS, HolidayTags.CHRISTIAN] },
  debreZeit: { tags: [HolidayTags.RELIGIOUS, HolidayTags.CHRISTIAN] },
  hosanna: { tags: [HolidayTags.RELIGIOUS, HolidayTags.CHRISTIAN] },
  siklet: { tags: [HolidayTags.RELIGIOUS, HolidayTags.CHRISTIAN, HolidayTags.PUBLIC] },
  fasika: {
    tags: [HolidayTags.PUBLIC, HolidayTags.RELIGIOUS, HolidayTags.CHRISTIAN],
  },
  rikbeKahnat: { tags: [HolidayTags.RELIGIOUS, HolidayTags.CHRISTIAN] },
  erget: { tags: [HolidayTags.RELIGIOUS, HolidayTags.CHRISTIAN] },
  paraclete: { tags: [HolidayTags.RELIGIOUS, HolidayTags.CHRISTIAN] },
  tsomeHawaryat: { tags: [HolidayTags.RELIGIOUS, HolidayTags.CHRISTIAN] },
  tsomeDihnet: { tags: [HolidayTags.RELIGIOUS, HolidayTags.CHRISTIAN] },
  eidFitr: {
    tags: [HolidayTags.PUBLIC, HolidayTags.RELIGIOUS, HolidayTags.MUSLIM],
  },
  eidAdha: {
    tags: [HolidayTags.PUBLIC, HolidayTags.RELIGIOUS, HolidayTags.MUSLIM],
  },
  moulid: {
    tags: [HolidayTags.PUBLIC, HolidayTags.RELIGIOUS, HolidayTags.MUSLIM],
  },
};

// Canonical fasting keys and list to avoid hardcoded strings
const FastingKeys = {
  ABIY_TSOME: 'ABIY_TSOME',
  TSOME_HAWARYAT: 'TSOME_HAWARYAT',
  TSOME_NEBIYAT: 'TSOME_NEBIYAT',
  NINEVEH: 'NINEVEH',
  FILSETA: 'FILSETA',
  RAMADAN: 'RAMADAN',
  TSOME_DIHENET: 'TSOME_DIHENET',
};

// Fasting metadata similar to holidayInfo, with i18n-friendly names and descriptions
const fastingInfo = {
  ABIY_TSOME: {
    name: { amharic: "ዐቢይ ጾም (ሁዳዴ)", english: "Great Lent (Abiy Tsome)" },
    description: {
      amharic: "ከፋሲካ በፊት የሚጾም 55 ቀናት የጾም ወቅት ነው።",
      english: "A 55-day fasting season observed before Easter in the Ethiopian Orthodox Church.",
    },
    tags: [HolidayTags.RELIGIOUS, HolidayTags.CHRISTIAN],
  },
  NINEVEH: {
    name: { amharic: "ጾመ ነነዌ", english: "Fast of Nineveh" },
    description: {
      amharic: "የነነዌ ሰዎች ለሰሩት ሐጢያት የእግዚአብሔርን ምህረትና ይቅርታ ለመጠየቅ የፆሙትን ለማስታወስ ነው።",
      english: "A three-day fast commemorating the repentance of the people of Nineveh.",
    },
    tags: [HolidayTags.RELIGIOUS, HolidayTags.CHRISTIAN],
  },
  TSOME_HAWARYAT: {
    name: { amharic: "ጾመ ሐዋርያት", english: "Apostles' Fast (Tsome Hawaryat)" },
    description: {
      amharic: "ክርስቶስ ከሙታን ተለይቶ ከተነሳ በሃላ ቅዱሳን ሀዋርያት ሰማያዊ ተልእኮ ስለተሰማቸው ከ50ቀን በሃላ በበአለ ጰራቅሊጦስ ማግስት መፆም ጀመሩ።",
      english: "Begins after Pentecost and lasts until Hamle 4 in the Ethiopian calendar.",
    },
    tags: [HolidayTags.RELIGIOUS, HolidayTags.CHRISTIAN],
  },
  TSOME_NEBIYAT: {
    name: { amharic: "የገና-ፆም (ጾመ ነቢያት)", english: "Fast of the Prophets (Tsome Nebiyat)" },
    description: {
      amharic: "ከህዳር 15 እስከ ታሕሳስ 28 ድረስ የሚጠብቅ የቋሚ ጾም ነው።",
      english: "A fixed fast observed from Hidar 15 to Tahsas 28.",
    },
    tags: [HolidayTags.RELIGIOUS, HolidayTags.CHRISTIAN],
  },
  FILSETA: {
    name: { amharic: "ፍልሰታ", english: "Filseta" },
    description: {
      amharic: "ፆመ ፍልሰታ /ከነሐሴ 1 እስከ ነሐሴ 14 ቀን/ የእመቤታችን ዕረፍት፣ ትንሣኤና ዕርገቷ የሚታሰብበት ወቅት ነው፡፡",
      english: "A fixed 14-day fast (Nehase 1–14) commemorating the Dormition, Resurrection, and Assumption of the Virgin Mary; a season of prayer and intercession.",
    },
    tags: [HolidayTags.RELIGIOUS, HolidayTags.CHRISTIAN],
  },
  RAMADAN: {
    name: { amharic: "ረመዳን", english: "Ramadan" },
    description: {
      amharic: "ረመዳን በሂጅራ አቆጣጠር ዘጠነኛው ወር እና በሙስሊሞች ዘንድ የጾም፣ ጸሎት ወር ነው",
      english: "The Islamic month of fasting from dawn to sunset; a time of prayer, reflection, and charity.",
    },
    tags: [HolidayTags.RELIGIOUS, HolidayTags.MUSLIM],
  },
  TSOME_DIHENET: {
    name: { amharic: "ጾመ ድኅነት (ረቡእ·ዓርብ)", english: "Fast of Salvation (Wed & Fri)" },
    description: {
      amharic: "ከበአለ ሀምሳ ውጭ በሳምንት ረቡእ እና አርብ የምንፆመው ነው።",
      english: "A fast observed on Wednesdays and Fridays outside of the 50 days after Easter.",
    },
    tags: [HolidayTags.RELIGIOUS, HolidayTags.CHRISTIAN],
  },
};


/***/ },

/***/ "./node_modules/kenat/src/conversions.js"
/*!***********************************************!*\
  !*** ./node_modules/kenat/src/conversions.js ***!
  \***********************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   fromDateToEC: () => (/* binding */ fromDateToEC),
/* harmony export */   getHijriYear: () => (/* binding */ getHijriYear),
/* harmony export */   hijriToGregorian: () => (/* binding */ hijriToGregorian),
/* harmony export */   islamicFormatter: () => (/* binding */ islamicFormatter),
/* harmony export */   toEC: () => (/* binding */ toEC),
/* harmony export */   toGC: () => (/* binding */ toGC),
/* harmony export */   toGCDate: () => (/* binding */ toGCDate)
/* harmony export */ });
/* harmony import */ var _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./errors/errorHandler.js */ "./node_modules/kenat/src/errors/errorHandler.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./utils.js */ "./node_modules/kenat/src/utils.js");




/**
 * Validates that all provided date parts are numbers.
 * @param {string} funcName - The name of the function being validated.
 * @param {Object} dateParts - An object where keys are param names and values are the inputs.
 * @throws {InvalidInputTypeError} if any value is not a number.
 */
function validateNumericInputs(funcName, dateParts) {
  for (const [name, value] of Object.entries(dateParts)) {
    if (typeof value !== 'number') {
      throw new _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_0__.InvalidInputTypeError(funcName, name, 'number', value);
    }
  }
}

/**
 * Converts an Ethiopian date to its corresponding Gregorian date.
 *
 * @param {number} ethYear - The Ethiopian year.
 * @param {number} ethMonth - The Ethiopian month (1-13).
 * @param {number} ethDay - The Ethiopian day of the month.
 * @returns {{ year: number, month: number, day: number }} The equivalent Gregorian date.
 * @throws {InvalidInputTypeError} If any input is not a number.
 * @throws {InvalidEthiopianDateError} If the provided Ethiopian date is invalid.
 */
function toGC(ethYear, ethMonth, ethDay) {
  // 1. Validate input types first
  validateNumericInputs('toGC', { ethYear, ethMonth, ethDay });

  // 2. Validate date range
  if (ethMonth < 1 || ethMonth > 13) {
    throw new _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_0__.InvalidEthiopianDateError(ethYear, ethMonth, ethDay)
  }
  const maxDay = ethMonth === 13 ? ((0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.isEthiopianLeapYear)(ethYear) ? 6 : 5) : 30
  if (ethDay < 1 || ethDay > maxDay) {
    throw new _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_0__.InvalidEthiopianDateError(ethYear, ethMonth, ethDay)
  }

  // 3. Perform conversion
  const newYear = (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.getGregorianDateOfEthiopianNewYear)(ethYear)
  const daysSinceNewYear = (ethMonth - 1) * 30 + ethDay - 1
  const newYearDOY = (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.dayOfYear)(newYear.gregorianYear, newYear.month, newYear.day)
  let gregorianDOY = newYearDOY + daysSinceNewYear
  let gregorianYear = newYear.gregorianYear
  const yearLength = (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.isGregorianLeapYear)(gregorianYear) ? 366 : 365

  if (gregorianDOY > yearLength) {
    gregorianDOY -= yearLength
    gregorianYear += 1
  }

  const { month, day } = (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.monthDayFromDayOfYear)(gregorianYear, gregorianDOY)
  return { year: gregorianYear, month, day }
}


/**
 * Converts a Gregorian date to the Ethiopian calendar (EC) date.
 *
 * @param {number} gYear - The Gregorian year (e.g., 2024).
 * @param {number} gMonth - The Gregorian month (1-12).
 * @param {number} gDay - The Gregorian day of the month (1-31).
 * @returns {{ year: number, month: number, day: number }} The corresponding Ethiopian calendar date.
 * @throws {InvalidInputTypeError} If any input is not a number.
 * @throws {InvalidGregorianDateError} If the input date is invalid or out of supported range.
 */
function toEC(gYear, gMonth, gDay) {
  // 1. Validate input types first
  validateNumericInputs('toEC', { gYear, gMonth, gDay });

  // 2. Validate date range and validity
  const isValidDate = (y, m, d) => {
    const date = new Date(Date.UTC(y, m - 1, d))
    return (
      date.getUTCFullYear() === y &&
      date.getUTCMonth() === m - 1 &&
      date.getUTCDate() === d
    )
  }

  const inputDate = new Date(Date.UTC(gYear, gMonth - 1, gDay))
  const minDate = new Date(Date.UTC(1900, 0, 1))
  const maxDate = new Date(Date.UTC(2100, 11, 31))

  if (!isValidDate(gYear, gMonth, gDay) || inputDate < minDate || inputDate > maxDate) {
    throw new _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_0__.InvalidGregorianDateError(gYear, gMonth, gDay)
  }

  // 3. Perform conversion
  const oneDay = 86400000
  const oneYear = 365 * oneDay
  const fourYears = 1461 * oneDay
  const baseDate = new Date(Date.UTC(1971, 8, 12))
  const diff = inputDate.getTime() - baseDate.getTime()
  const fourYearCycles = Math.floor(diff / fourYears)
  let remainingYears = Math.floor((diff - fourYearCycles * fourYears) / oneYear)

  if (remainingYears === 4) remainingYears = 3

  const remainingMonths = Math.floor(
    (diff - fourYearCycles * fourYears - remainingYears * oneYear) / (30 * oneDay)
  )

  const remainingDays = Math.floor(
    (diff - fourYearCycles * fourYears - remainingYears * oneYear - remainingMonths * 30 * oneDay) / oneDay
  )

  const ethYear = 1964 + fourYearCycles * 4 + remainingYears
  const month = remainingMonths + 1
  const day = remainingDays + 1

  return { year: ethYear, month, day }
}

/**
 * Converts an Ethiopian date to a Gregorian Calendar JavaScript Date object (UTC).
 *
 * @param {number} ethYear - The Ethiopian year.
 * @param {number} ethMonth - The Ethiopian month (1-based).
 * @param {number} ethDay - The Ethiopian day.
 * @returns {Date} A JavaScript Date object representing the equivalent Gregorian date in UTC.
 */
function toGCDate(ethYear, ethMonth, ethDay) {
  const { year, month, day } = toGC(ethYear, ethMonth, ethDay);
  return new Date(Date.UTC(year, month - 1, day));
}

/**
 * Converts a JavaScript Date object to the Ethiopian Calendar (EC) date representation.
 *
 * @param {Date} dateObj - The JavaScript Date object to convert.
 * @returns {*} The Ethiopian Calendar date, as returned by the `toEC` function.
 */
function fromDateToEC(dateObj) {
  return toEC(
    dateObj.getFullYear(),
    dateObj.getMonth() + 1,
    dateObj.getDate()
  );
}

// muslim conversions

const islamicFormatter = new Intl.DateTimeFormat('en-TN-u-ca-islamic', {
  day: 'numeric',
  month: 'numeric',
  year: 'numeric',
});

/**
 * Get Hijri year from a Gregorian date
 * @param {Date} date
 * @returns {number} hijri year
 */
function getHijriYear(date) {
  const parts = islamicFormatter.formatToParts(date);
  let hYear = null;
  parts.forEach(({ type, value }) => {
    if (type === 'year') hYear = parseInt(value, 10);
  });
  return hYear;
}

const hijriToGregorianCache = new Map();

/**
 * Converts a Hijri date to the corresponding Gregorian date within a given Gregorian year.
 *
 * @param {number} hYear - Hijri year (e.g., 1445)
 * @param {number} hMonth - Hijri month (1–12)
 * @param {number} hDay - Hijri day (1–30)
 * @param {number} gregorianYear - Target Gregorian year to restrict the search range
 * @returns {Date|null} Gregorian Date object or null if not found
 */
function hijriToGregorian(hYear, hMonth, hDay, gregorianYear) {
  const cacheKey = `${hYear}-${hMonth}-${hDay}-${gregorianYear}`;
  if (hijriToGregorianCache.has(cacheKey)) {
    return hijriToGregorianCache.get(cacheKey);
  }

  const baseDate = new Date(gregorianYear - 1, 0, 1);
  for (let offset = 0; offset <= 730; offset++) {
    const testDate = new Date(baseDate);
    testDate.setDate(testDate.getDate() + offset);

    const parts = islamicFormatter.formatToParts(testDate);
    const hijriParts = {};
    parts.forEach(({ type, value }) => {
      if (type !== 'literal') hijriParts[type] = parseInt(value, 10);
    });

    if (
      hijriParts.year === hYear &&
      hijriParts.month === hMonth &&
      hijriParts.day === hDay &&
      testDate.getFullYear() === gregorianYear
    ) {
      hijriToGregorianCache.set(cacheKey, testDate);
      return testDate;
    }
  }

  hijriToGregorianCache.set(cacheKey, null);
  return null;
}

/***/ },

/***/ "./node_modules/kenat/src/dayArithmetic.js"
/*!*************************************************!*\
  !*** ./node_modules/kenat/src/dayArithmetic.js ***!
  \*************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   addDays: () => (/* binding */ addDays),
/* harmony export */   addMonths: () => (/* binding */ addMonths),
/* harmony export */   addYears: () => (/* binding */ addYears),
/* harmony export */   diffBreakdown: () => (/* binding */ diffBreakdown),
/* harmony export */   diffInDays: () => (/* binding */ diffInDays),
/* harmony export */   diffInMonths: () => (/* binding */ diffInMonths),
/* harmony export */   diffInYears: () => (/* binding */ diffInYears)
/* harmony export */ });
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./utils.js */ "./node_modules/kenat/src/utils.js");



/**
 * Adds a specified number of days to an Ethiopian date.
 *
 * @param {Object} ethiopian - The Ethiopian date object { year, month, day }.
 * @param {number} days - The number of days to add.
 * @returns {Object} The resulting Ethiopian date.
 * @throws {InvalidInputTypeError} If inputs are not of the correct type.
 */
function addDays(ethiopian, days) {
    (0,_utils_js__WEBPACK_IMPORTED_MODULE_0__.validateEthiopianDateObject)(ethiopian, 'addDays', 'ethiopian');
    (0,_utils_js__WEBPACK_IMPORTED_MODULE_0__.validateNumericInputs)('addDays', { days });

    let { year, month, day } = ethiopian;
    day += days;

    // Handle positive days (moving forward)
    while (day > (0,_utils_js__WEBPACK_IMPORTED_MODULE_0__.getEthiopianDaysInMonth)(year, month)) {
        day -= (0,_utils_js__WEBPACK_IMPORTED_MODULE_0__.getEthiopianDaysInMonth)(year, month);
        month += 1;

        if (month > 13) {
            month = 1;
            year += 1;
        }
    }

    // Handle negative days (moving backward)
    while (day <= 0) {
        month -= 1;
        if (month < 1) {
            month = 13;
            year -= 1;
        }
        day += (0,_utils_js__WEBPACK_IMPORTED_MODULE_0__.getEthiopianDaysInMonth)(year, month);
    }

    return { year, month, day };
}

/**
 * Adds a specified number of months to an Ethiopian date.
 *
 * @param {Object} ethiopian - The Ethiopian date object { year, month, day }.
 * @param {number} months - The number of months to add.
 * @returns {Object} The resulting Ethiopian date.
 * @throws {InvalidInputTypeError} If inputs are not of the correct type.
 */
function addMonths(ethiopian, months) {
    (0,_utils_js__WEBPACK_IMPORTED_MODULE_0__.validateEthiopianDateObject)(ethiopian, 'addMonths', 'ethiopian');
    (0,_utils_js__WEBPACK_IMPORTED_MODULE_0__.validateNumericInputs)('addMonths', { months });

    let { year, month, day } = ethiopian;
    let totalMonths = month + months;

    year += Math.floor((totalMonths - 1) / 13);
    month = ((totalMonths - 1) % 13 + 13) % 13 + 1;

    const daysInTargetMonth = (0,_utils_js__WEBPACK_IMPORTED_MODULE_0__.getEthiopianDaysInMonth)(year, month);
    if (day > daysInTargetMonth) {
        day = daysInTargetMonth;
    }

    return { year, month, day };
}

/**
 * Adds a specified number of years to an Ethiopian date.
 *
 * @param {Object} ethiopian - The Ethiopian date object { year, month, day }.
 * @param {number} years - The number of years to add.
 * @returns {Object} The resulting Ethiopian date.
 * @throws {InvalidInputTypeError} If inputs are not of the correct type.
 */
function addYears(ethiopian, years) {
    (0,_utils_js__WEBPACK_IMPORTED_MODULE_0__.validateEthiopianDateObject)(ethiopian, 'addYears', 'ethiopian');
    (0,_utils_js__WEBPACK_IMPORTED_MODULE_0__.validateNumericInputs)('addYears', { years });

    let { year, month, day } = ethiopian;
    year += years;

    if (month === 13 && day === 6 && !(0,_utils_js__WEBPACK_IMPORTED_MODULE_0__.isEthiopianLeapYear)(year)) {
        day = 5;
    }

    return { year, month, day };
}

/**
 * Calculates the difference in days between two Ethiopian dates.
 *
 * @param {Object} a - The first Ethiopian date object.
 * @param {Object} b - The second Ethiopian date object.
 * @returns {number} The difference in days.
 * @throws {InvalidInputTypeError} If inputs are not valid date objects.
 */
function diffInDays(a, b) {
    (0,_utils_js__WEBPACK_IMPORTED_MODULE_0__.validateEthiopianDateObject)(a, 'diffInDays', 'a');
    (0,_utils_js__WEBPACK_IMPORTED_MODULE_0__.validateEthiopianDateObject)(b, 'diffInDays', 'b');

    const totalDays = (eth) => {
        let days = 0;
        for (let y = 1; y < eth.year; y++) {
            days += (0,_utils_js__WEBPACK_IMPORTED_MODULE_0__.isEthiopianLeapYear)(y) ? 366 : 365;
        }
        for (let m = 1; m < eth.month; m++) {
            days += (0,_utils_js__WEBPACK_IMPORTED_MODULE_0__.getEthiopianDaysInMonth)(eth.year, m);
        }
        days += eth.day;
        return days;
    };

    return totalDays(a) - totalDays(b);
}

/**
 * Calculates the difference in months between two Ethiopian dates.
 *
 * @param {Object} a - The first Ethiopian date object.
 * @param {Object} b - The second Ethiopian date object.
 * @returns {number} The difference in months.
 * @throws {InvalidInputTypeError} If inputs are not valid date objects.
 */
function diffInMonths(a, b) {
    (0,_utils_js__WEBPACK_IMPORTED_MODULE_0__.validateEthiopianDateObject)(a, 'diffInMonths', 'a');
    (0,_utils_js__WEBPACK_IMPORTED_MODULE_0__.validateEthiopianDateObject)(b, 'diffInMonths', 'b');

    const totalMonthsA = a.year * 13 + (a.month - 1);
    const totalMonthsB = b.year * 13 + (b.month - 1);
    let diff = totalMonthsA - totalMonthsB;

    if (a.day < b.day) {
        diff -= 1;
    }

    return diff;
}

/**
 * Calculates the difference in years between two Ethiopian dates.
 *
 * @param {Object} a - The first Ethiopian date object.
 * @param {Object} b - The second Ethiopian date object.
 * @returns {number} The difference in years.
 * @throws {InvalidInputTypeError} If inputs are not valid date objects.
 */
function diffInYears(a, b) {
    (0,_utils_js__WEBPACK_IMPORTED_MODULE_0__.validateEthiopianDateObject)(a, 'diffInYears', 'a');
    (0,_utils_js__WEBPACK_IMPORTED_MODULE_0__.validateEthiopianDateObject)(b, 'diffInYears', 'b');

    const isAfter = (a.year > b.year) ||
        (a.year === b.year && a.month > b.month) ||
        (a.year === b.year && a.month === b.month && a.day >= b.day);

    const [later, earlier] = isAfter ? [a, b] : [b, a];
    let diff = later.year - earlier.year;

    if (later.month < earlier.month || (later.month === earlier.month && later.day < earlier.day)) {
        diff--;
    }

    const finalDiff = isAfter ? diff : -diff;

    // Coerce -0 to 0 to ensure strict equality passes in tests.
    if (finalDiff === 0) {
        return 0;
    }

    return finalDiff;
}

/**
 * Calculates a human-friendly breakdown between two Ethiopian dates.
 * Iteratively accumulates years, then months, then days to avoid off-by-one issues.
 *
 * @param {Object} a - First Ethiopian date { year, month, day }.
 * @param {Object} b - Second Ethiopian date { year, month, day }.
 * @param {Object} [options]
 * @param {Array<'years'|'months'|'days'>} [options.units=['years','months','days']] - Units to include, in order.
 * @returns {{ sign: 1|-1, years?: number, months?: number, days?: number, totalDays: number }}
 */
function diffBreakdown(a, b, options = {}) {
    (0,_utils_js__WEBPACK_IMPORTED_MODULE_0__.validateEthiopianDateObject)(a, 'diffBreakdown', 'a');
    (0,_utils_js__WEBPACK_IMPORTED_MODULE_0__.validateEthiopianDateObject)(b, 'diffBreakdown', 'b');

    const { units = ['years', 'months', 'days'] } = options;
    const totalDaysDiff = diffInDays(a, b); // positive if a after b

    const sign = totalDaysDiff === 0 ? 1 : (totalDaysDiff > 0 ? 1 : -1);
    const later = sign >= 0 ? a : b;
    const earlier = sign >= 0 ? b : a;

    let cursor = { ...earlier };
    const result = { sign, totalDays: Math.abs(totalDaysDiff) };

    if (units.includes('years')) {
        let years = 0;
        while (true) {
            const next = addYears(cursor, 1);
            if (diffInDays(later, next) >= 0) {
                years += 1;
                cursor = next;
            } else {
                break;
            }
        }
        result.years = years;
    }

    if (units.includes('months')) {
        let months = 0;
        while (true) {
            const next = addMonths(cursor, 1);
            if (diffInDays(later, next) >= 0) {
                months += 1;
                cursor = next;
            } else {
                break;
            }
        }
        result.months = months;
    }

    if (units.includes('days')) {
        result.days = Math.abs(diffInDays(later, cursor));
    }

    return result;
}


/***/ },

/***/ "./node_modules/kenat/src/errors/errorHandler.js"
/*!*******************************************************!*\
  !*** ./node_modules/kenat/src/errors/errorHandler.js ***!
  \*******************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   GeezConverterError: () => (/* binding */ GeezConverterError),
/* harmony export */   InvalidDateFormatError: () => (/* binding */ InvalidDateFormatError),
/* harmony export */   InvalidEthiopianDateError: () => (/* binding */ InvalidEthiopianDateError),
/* harmony export */   InvalidGregorianDateError: () => (/* binding */ InvalidGregorianDateError),
/* harmony export */   InvalidGridConfigError: () => (/* binding */ InvalidGridConfigError),
/* harmony export */   InvalidInputTypeError: () => (/* binding */ InvalidInputTypeError),
/* harmony export */   InvalidTimeError: () => (/* binding */ InvalidTimeError),
/* harmony export */   KenatError: () => (/* binding */ KenatError),
/* harmony export */   UnknownHolidayError: () => (/* binding */ UnknownHolidayError),
/* harmony export */   UnrecognizedInputError: () => (/* binding */ UnrecognizedInputError)
/* harmony export */ });
/* /src/errors/index.js */

/**
 * Base class for all custom errors in the Kenat library.
 */
class KenatError extends Error {
    constructor(message) {
        super(message);
        this.name = this.constructor.name;
    }

    /**
     * Provides a serializable representation of the error.
     * @returns {Object} A plain object with error details.
     */
    toJSON() {
        return {
            type: this.name,
            message: this.message,
        };
    }
}

/**
 * Thrown when an Ethiopian date is numerically invalid (e.g., month 14).
 */
class InvalidEthiopianDateError extends KenatError {
    constructor(year, month, day) {
        super(`Invalid Ethiopian date: ${year}/${month}/${day}`);
        this.date = { year, month, day };
    }

    toJSON() {
        return {
            ...super.toJSON(),
            date: this.date,
            validRange: {
                month: "1–13",
                day: "1–30 (or 5/6 for the 13th month)",
            },
        };
    }
}

/**
 * Thrown when a Gregorian date is numerically invalid.
 */
class InvalidGregorianDateError extends KenatError {
    constructor(year, month, day) {
        super(`Invalid Gregorian date: ${year}/${month}/${day}`);
        this.date = { year, month, day };
    }

    toJSON() {
        return {
            ...super.toJSON(),
            date: this.date,
            validRange: {
                month: "1–12",
                day: "1–31 (depending on month)",
            },
        };
    }
}

/**
 * Thrown when a date string provided to the constructor has an invalid format.
 */
class InvalidDateFormatError extends KenatError {
    constructor(inputString) {
        super(`Invalid date string format: "${inputString}". Expected 'yyyy/mm/dd' or 'yyyy-mm-dd'.`);
        this.inputString = inputString;
    }

    toJSON() {
        return {
            ...super.toJSON(),
            inputString: this.inputString,
        };
    }
}

/**
 * Thrown when the Kenat constructor receives an input type it cannot handle.
 */
class UnrecognizedInputError extends KenatError {
    constructor(input) {
        const inputType = typeof input;
        super(`Unrecognized input type for Kenat constructor: ${inputType}`);
        this.input = input;
    }

    toJSON() {
        return {
            ...super.toJSON(),
            inputType: typeof this.input,
        };
    }
}

/**
 * Thrown for errors occurring during Ge'ez numeral conversion.
 */
class GeezConverterError extends KenatError {
    constructor(message) {
        super(message);
    }
}

/**
 * Thrown when a function receives an argument of an incorrect type.
 */
class InvalidInputTypeError extends KenatError {
    constructor(functionName, parameterName, expectedType, receivedValue) {
        const receivedType = typeof receivedValue;
        super(`Invalid type for parameter '${parameterName}' in function '${functionName}'. Expected '${expectedType}' but got '${receivedType}'.`);
        this.functionName = functionName;
        this.parameterName = parameterName;
        this.expectedType = expectedType;
        this.receivedValue = receivedValue;
    }

    toJSON() {
        return {
            ...super.toJSON(),
            functionName: this.functionName,
            parameterName: this.parameterName,
            expectedType: this.expectedType,
            receivedType: typeof this.receivedValue,
        };
    }
}

/**
 * Thrown for errors related to invalid time components.
 */
class InvalidTimeError extends KenatError {
    constructor(message) {
        super(message);
    }
}

/**
 * Thrown for invalid configuration options passed to MonthGrid.
 */
class InvalidGridConfigError extends KenatError {
    constructor(message) {
        super(message);
    }
}

/**
 * Thrown when an unknown holiday key is used.
 */
class UnknownHolidayError extends KenatError {
    constructor(holidayKey) {
        super(`Unknown movable holiday key: "${holidayKey}"`);
        this.holidayKey = holidayKey;
    }

    toJSON() {
        return {
            ...super.toJSON(),
            holidayKey: this.holidayKey,
        };
    }
}


/***/ },

/***/ "./node_modules/kenat/src/fasting.js"
/*!*******************************************!*\
  !*** ./node_modules/kenat/src/fasting.js ***!
  \*******************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   getFastingDays: () => (/* binding */ getFastingDays),
/* harmony export */   getFastingInfo: () => (/* binding */ getFastingInfo),
/* harmony export */   getFastingPeriod: () => (/* binding */ getFastingPeriod)
/* harmony export */ });
/* harmony import */ var _bahireHasab_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./bahireHasab.js */ "./node_modules/kenat/src/bahireHasab.js");
/* harmony import */ var _holidays_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./holidays.js */ "./node_modules/kenat/src/holidays.js");
/* harmony import */ var _dayArithmetic_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./dayArithmetic.js */ "./node_modules/kenat/src/dayArithmetic.js");
/* harmony import */ var _constants_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./constants.js */ "./node_modules/kenat/src/constants.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./utils.js */ "./node_modules/kenat/src/utils.js");






/**
 * Calculates the start and end dates of a specific fasting period for a given year.
 * @param {'ABIY_TSOME' | 'TSOME_HAWARYAT' | 'TSOME_NEBIYAT' | 'NINEVEH' | 'RAMADAN'} fastKey - The key for the fast.
 * @param {number} ethiopianYear - The Ethiopian year.
 * @returns {{start: object, end: object}|null} An object with start and end PLAIN date objects.
 */
function getFastingPeriod(fastKey, ethiopianYear) {
    const bh = (0,_bahireHasab_js__WEBPACK_IMPORTED_MODULE_0__.getBahireHasab)(ethiopianYear);

    switch (fastKey) {
        case _constants_js__WEBPACK_IMPORTED_MODULE_3__.FastingKeys.ABIY_TSOME: {
            const start = bh.movableFeasts.abiyTsome?.ethiopian;
            const end = bh.movableFeasts.siklet?.ethiopian;
            if (start && end) {
                return { start, end };
            }
            return null;
        }

        case _constants_js__WEBPACK_IMPORTED_MODULE_3__.FastingKeys.TSOME_HAWARYAT: {
            const start = bh.movableFeasts.tsomeHawaryat?.ethiopian;
            const end = { year: ethiopianYear, month: 11, day: 4 };
            if (start) {
                return { start, end };
            }
            return null;
        }

        case _constants_js__WEBPACK_IMPORTED_MODULE_3__.FastingKeys.NINEVEH: {
            const start = bh.movableFeasts.nineveh?.ethiopian;
            if (start) {
                const end = (0,_dayArithmetic_js__WEBPACK_IMPORTED_MODULE_2__.addDays)(start, 2);
                return { start, end };
            }
            return null;
        }

        case _constants_js__WEBPACK_IMPORTED_MODULE_3__.FastingKeys.TSOME_NEBIYAT: {
            const start = { year: ethiopianYear, month: 3, day: 15 };
            const end = { year: ethiopianYear, month: 4, day: 28 };
            return { start, end };
        }

        case _constants_js__WEBPACK_IMPORTED_MODULE_3__.FastingKeys.FILSETA: {
            // Nehase 1 to Nehase 14
            const start = { year: ethiopianYear, month: 12, day: 1 };
            const end = { year: ethiopianYear, month: 12, day: 14 };
            return { start, end };
        }

        case _constants_js__WEBPACK_IMPORTED_MODULE_3__.FastingKeys.RAMADAN: {
            const ranges = (0,_holidays_js__WEBPACK_IMPORTED_MODULE_1__.findHijriMonthRanges)(ethiopianYear, 9);
            return ranges.length > 0 ? ranges[0] : null;
        }

        default:
            return null;
    }
}


/**
 * Returns fasting information (names, descriptions, period) for a given fast and year.
 * @param {'ABIY_TSOME'|'TSOME_HAWARYAT'|'TSOME_NEBIYAT'|'NINEVEH'|'RAMADAN'} fastKey
 * @param {number} ethiopianYear
 * @param {{lang?: 'amharic'|'english'}} options
 * @returns {{ key: string, name: string, description: string, period: { start: object, end: object } } | null}
 */
function getFastingInfo(fastKey, ethiopianYear, options = {}) {
    (0,_utils_js__WEBPACK_IMPORTED_MODULE_4__.validateNumericInputs)('getFastingInfo', { ethiopianYear });
    const { lang = 'amharic' } = options;
    const info = _constants_js__WEBPACK_IMPORTED_MODULE_3__.fastingInfo[fastKey];
    if (!info) return null;

    const name = info?.name?.[lang] || info?.name?.english;
    const description = info?.description?.[lang] || info?.description?.english;
    // TSOME_DIHENET is a weekly fast (Wed/Fri) with an exception; it doesn't have a single contiguous period.
    if (fastKey === _constants_js__WEBPACK_IMPORTED_MODULE_3__.FastingKeys.TSOME_DIHENET) {
        return {
            key: fastKey,
            name,
            description,
            tags: info.tags,
            period: null,
        };
    }

    const period = getFastingPeriod(fastKey, ethiopianYear);
    if (!period) return null;

    return {
        key: fastKey,
        name,
        description,
        tags: info.tags,
        period,
    };
}

/**
 * Checks if a given Ethiopian date is an Orthodox weekly fasting day (Tsome Dihnet).
 * Rules:
 * - Fasting occurs every Wednesday and Friday.
 * - Exception: for the 50 days after Easter (Fasika) up to and including Pentecost (Paraclete),
 *   Wednesdays and Fridays are NOT considered fasting days.
 *
 * @param {{year:number, month:number, day:number}} etDate - Ethiopian date object.
 * @returns {boolean} true if it's a fasting day, false otherwise.
 */
function isTsomeDihnetFastDay(etDate) {
    (0,_utils_js__WEBPACK_IMPORTED_MODULE_4__.validateEthiopianDateObject)(etDate, 'isTsomeDihnetFastDay', 'etDate');

    const weekday = (0,_utils_js__WEBPACK_IMPORTED_MODULE_4__.getWeekday)(etDate); // 0=Sun ... 6=Sat
    const isWedOrFri = (weekday === 3 || weekday === 5);
    if (!isWedOrFri) return false;

    // Get Easter (Fasika) for the year and apply 50-day exception window
    const bh = (0,_bahireHasab_js__WEBPACK_IMPORTED_MODULE_0__.getBahireHasab)(etDate.year);
    const fasika = bh?.movableFeasts?.fasika?.ethiopian;
    const paraclete = bh?.movableFeasts?.paraclete?.ethiopian;
    if (!fasika || !paraclete) {
        // If for some reason we cannot compute the window, default to standard Wed/Fri fasting.
        return true;
    }

    const daysFromEaster = (0,_dayArithmetic_js__WEBPACK_IMPORTED_MODULE_2__.diffInDays)(etDate, fasika);
    const inPentecostSeason = daysFromEaster >= 1 && (0,_dayArithmetic_js__WEBPACK_IMPORTED_MODULE_2__.diffInDays)(etDate, paraclete) <= 0;
    return !inPentecostSeason;
}

// (no export) private helper only

/**
 * Return an array of day numbers in the given Ethiopian month that belong to a fasting period.
 * For TSOME_DIHENET, it returns all Wednesdays and Fridays excluding the 50-day period after Easter (through Pentecost).
 * For fixed/range fasts, it returns the days intersecting the fast period.
 *
 * @param {string} fastKey - One of FastingKeys
 * @param {number} year - Ethiopian year
 * @param {number} month - Ethiopian month (1-13)
 * @returns {number[]}
 */
function getFastingDays(fastKey, year, month) {
    (0,_utils_js__WEBPACK_IMPORTED_MODULE_4__.validateNumericInputs)('getFastingDays', { year, month });
    const daysInMonth = (0,_utils_js__WEBPACK_IMPORTED_MODULE_4__.getEthiopianDaysInMonth)(year, month);

    if (fastKey === _constants_js__WEBPACK_IMPORTED_MODULE_3__.FastingKeys.TSOME_DIHENET) {
        const out = [];
        for (let d = 1; d <= daysInMonth; d++) {
            if (isTsomeDihnetFastDay({ year, month, day: d })) out.push(d);
        }
        return out;
    }

    // For other fasts: compute period and intersect with the month
    const period = getFastingPeriod(fastKey, year);
    if (!period) return [];

    const startYearMonth = { y: period.start.year, m: period.start.month };
    const endYearMonth = { y: period.end.year, m: period.end.month };

    // If the month is completely outside, return []
    const before = (year < startYearMonth.y) || (year === startYearMonth.y && month < startYearMonth.m);
    const after = (year > endYearMonth.y) || (year === endYearMonth.y && month > endYearMonth.m);
    if (before || after) return [];

    const startDay = (year === period.start.year && month === period.start.month) ? period.start.day : 1;
    const endDay = (year === period.end.year && month === period.end.month) ? period.end.day : daysInMonth;
    const result = [];
    for (let d = startDay; d <= endDay; d++) result.push(d);
    return result;
}


/***/ },

/***/ "./node_modules/kenat/src/formatting.js"
/*!**********************************************!*\
  !*** ./node_modules/kenat/src/formatting.js ***!
  \**********************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   formatInGeezAmharic: () => (/* binding */ formatInGeezAmharic),
/* harmony export */   formatShort: () => (/* binding */ formatShort),
/* harmony export */   formatStandard: () => (/* binding */ formatStandard),
/* harmony export */   formatWithTime: () => (/* binding */ formatWithTime),
/* harmony export */   formatWithWeekday: () => (/* binding */ formatWithWeekday),
/* harmony export */   toISODateString: () => (/* binding */ toISODateString)
/* harmony export */ });
/* harmony import */ var _geezConverter_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./geezConverter.js */ "./node_modules/kenat/src/geezConverter.js");
/* harmony import */ var _constants_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./constants.js */ "./node_modules/kenat/src/constants.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./utils.js */ "./node_modules/kenat/src/utils.js");





/**
 * Formats an Ethiopian date using language-specific month name and Arabic numerals.
 *
 * @param {{year: number, month: number, day: number}} etDate - Ethiopian date object
 * @param {'amharic'|'english'} [lang='amharic'] - Language for month name
 * @returns {string} Formatted string like "መስከረም 10 2016"
 */
function formatStandard(etDate, lang = 'amharic') {
  const names = _constants_js__WEBPACK_IMPORTED_MODULE_1__.monthNames[lang] || _constants_js__WEBPACK_IMPORTED_MODULE_1__.monthNames.amharic;
  const monthName = names[etDate.month - 1] || `Month${etDate.month}`;
  return `${monthName} ${etDate.day} ${etDate.year}`;
}

/**
 * Formats an Ethiopian date in Geez numerals with Amharic month name.
 *
 * @param {{year: number, month: number, day: number}} etDate - Ethiopian date
 * @returns {string} Example: "መስከረም ፲፩ ፳፻፲፮"
 */
function formatInGeezAmharic(etDate) {
  const monthName = _constants_js__WEBPACK_IMPORTED_MODULE_1__.monthNames.amharic[etDate.month - 1] || `Month${etDate.month}`;
  return `${monthName} ${(0,_geezConverter_js__WEBPACK_IMPORTED_MODULE_0__.toGeez)(etDate.day)} ${(0,_geezConverter_js__WEBPACK_IMPORTED_MODULE_0__.toGeez)(etDate.year)}`;
}

/**
 * Formats an Ethiopian date and time as a string.
 *
 * @param {{year: number, month: number, day: number}} etDate - Ethiopian date
 * @param {import('../Time.js').Time} time - An instance of the Time class
 * @param {'amharic'|'english'} [lang='amharic'] - Language for suffix
 * @returns {string} Example: "መስከረም 10 2016 08:30 ጠዋት"
 */
function formatWithTime(etDate, time, lang = 'amharic') {
  const base = formatStandard(etDate, lang);

  // THIS IS THE FIX: Ensure zeroAsDash is false for this specific format.
  const timeString = time.format({
    lang,
    useGeez: false,
    zeroAsDash: false
  });

  return `${base} ${timeString}`;
}

/**
 * Formats an Ethiopian date object with the weekday name, month name, day, and year.
 *
 * @param {Object} etDate - The Ethiopian date object to format.
 * @param {number} etDate.day - The day of the month.
 * @param {number} etDate.month - The month number (1-based).
 * @param {number} etDate.year - The year.
 * @param {string} [lang='amharic'] - The language to use for weekday and month names ('amharic', 'english', etc.).
 * @param {boolean} [useGeez=false] - Whether to format the day and year in Geez numerals.
 * @returns {string} The formatted date string, e.g., "ማክሰኞ, መስከረም 1 2016".
 */
function formatWithWeekday(etDate, lang = 'amharic', useGeez = false) {
  const weekdayIndex = (0,_utils_js__WEBPACK_IMPORTED_MODULE_2__.getWeekday)(etDate);
  const weekdayName = _constants_js__WEBPACK_IMPORTED_MODULE_1__.daysOfWeek[lang]?.[weekdayIndex] || _constants_js__WEBPACK_IMPORTED_MODULE_1__.daysOfWeek.amharic[weekdayIndex];
  const monthName = _constants_js__WEBPACK_IMPORTED_MODULE_1__.monthNames[lang]?.[etDate.month - 1] || `Month${etDate.month}`;
  const day = useGeez ? (0,_geezConverter_js__WEBPACK_IMPORTED_MODULE_0__.toGeez)(etDate.day) : etDate.day;
  const year = useGeez ? (0,_geezConverter_js__WEBPACK_IMPORTED_MODULE_0__.toGeez)(etDate.year) : etDate.year;

  return `${weekdayName}, ${monthName} ${day} ${year}`;
}

/**
 * Returns Ethiopian date in short "yyyy/mm/dd" format.
 * @param {{year: number, month: number, day: number}} etDate 
 * @returns {string} e.g., "2017/10/25"
 */
function formatShort(etDate) {
  const y = etDate.year;
  const m = etDate.month.toString().padStart(2, '0');
  const d = etDate.day.toString().padStart(2, '0');
  return `${y}/${m}/${d}`;
}

/**
 * Returns an ISO-like string: "YYYY-MM-DD" or "YYYY-MM-DDTHH:mm".
 * @param {{year: number, month: number, day: number}} etDate 
 * @param {{hour: number, minute: number, period: 'day'|'night'}|null} time 
 * @returns {string}
 */
function toISODateString(etDate, time = null) {
  const y = etDate.year;
  const m = etDate.month.toString().padStart(2, '0');
  const d = etDate.day.toString().padStart(2, '0');

  if (!time) return `${y}-${m}-${d}`;

  const hr = time.hour.toString().padStart(2, '0');
  const min = time.minute.toString().padStart(2, '0');
  const suffix = time.period === 'night' ? '+12h' : '';

  return `${y}-${m}-${d}T${hr}:${min}${suffix}`;
}

/***/ },

/***/ "./node_modules/kenat/src/geezConverter.js"
/*!*************************************************!*\
  !*** ./node_modules/kenat/src/geezConverter.js ***!
  \*************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   toArabic: () => (/* binding */ toArabic),
/* harmony export */   toGeez: () => (/* binding */ toGeez)
/* harmony export */ });
/* harmony import */ var _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./errors/errorHandler.js */ "./node_modules/kenat/src/errors/errorHandler.js");
/**
 * ethiopianNumberConverter.js
 *
 * Converts Arabic numerals (natural numbers) to their equivalent Ethiopic numerals.
 * Supports numbers from 1 up to 99999999.
 * 
 * Example:
 *   toGeez(1);     // '፩'
 *   toGeez(30);    // '፴'
 *   toGeez(123);   // '፻፳፫'
 *   toGeez(10000); // '፼'
 * 
 * @author Melaku Demeke
 * @license MIT
 */
/* /src/geezConverter.js (Updated) */
/* /src/geezConverter.js (Updated) */



const symbols = {
    ones: ['', '፩', '፪', '፫', '፬', '፭', '፮', '፯', '፰', '፱'],
    tens: ['', '፲', '፳', '፴', '፵', '፶', '፷', '፸', '፹', '፺'],
    hundred: '፻',
    tenThousand: '፼'
};

/**
 * Converts a natural number to Ethiopic numeral string.
 *
 * @param {number|string} input - The number to convert (positive integer only).
 * @returns {string} Ethiopic numeral string.
 * @throws {GeezConverterError} If input is not a valid positive integer.
 */
function toGeez(input) {
    if (typeof input !== 'number' && typeof input !== 'string') {
        throw new _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_0__.GeezConverterError("Input must be a number or a string.");
    }

    const num = Number(input);

    if (isNaN(num) || !Number.isInteger(num) || num < 0) {
        throw new _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_0__.GeezConverterError("Input must be a non-negative integer.");
    }
    
    if (num === 0) return '0'; // Often Ge'ez doesn't have a zero, but useful for modern contexts.

    // Helper for numbers 1-99
    function convertBelow100(n) {
        if (n <= 0) return '';
        const tensDigit = Math.floor(n / 10);
        const onesDigit = n % 10;
        return symbols.tens[tensDigit] + symbols.ones[onesDigit];
    }
    
    if (num < 100) {
        return convertBelow100(num);
    }
    
    if (num === 100) return symbols.hundred;
    
    if (num < 10000) {
        const hundreds = Math.floor(num / 100);
        const remainder = num % 100;
        // For numbers like 101, it's ፻፩, not ፩፻፩. If the hundred part is 1, don't add a prefix.
        const hundredPart = (hundreds > 1 ? convertBelow100(hundreds) : '') + symbols.hundred;
        return hundredPart + convertBelow100(remainder);
    }
    
    // For numbers >= 10000, use recursion
    const tenThousandPart = Math.floor(num / 10000);
    const remainder = num % 10000;
    
    // If the ten-thousand part is 1, no prefix is needed (e.g., ፼, not ፩፼)
    const tenThousandGeez = (tenThousandPart > 1 ? toGeez(tenThousandPart) : '') + symbols.tenThousand;
    
    return tenThousandGeez + (remainder > 0 ? toGeez(remainder) : '');
}


/**
 * Converts a Ge'ez numeral string to its Arabic numeral equivalent.
 *
 * @param {string} geezStr - The Ge'ez numeral string to convert.
 * @returns {number} The Arabic numeral representation of the input string.
 * @throws {GeezConverterError} If the input is not a valid Ge'ez numeral string.
 */
function toArabic(geezStr) {
    if (typeof geezStr !== 'string') {
        throw new _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_0__.GeezConverterError('Input must be a non-empty string.');
    }
    if (geezStr.trim() === '') {
        return 0; // Or throw error, depending on desired behavior for empty string
    }

    const reverseMap = {};
    symbols.ones.forEach((char, i) => { if (char) reverseMap[char] = i; });
    symbols.tens.forEach((char, i) => { if (char) reverseMap[char] = i * 10; });
    reverseMap[symbols.hundred] = 100;
    reverseMap[symbols.tenThousand] = 10000;

    let total = 0;
    let currentNumber = 0;

    for (const char of geezStr) {
        const value = reverseMap[char];

        if (value === undefined) {
            throw new _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_0__.GeezConverterError(`Unknown Ge'ez numeral: ${char}`);
        }

        if (value === 100 || value === 10000) {
            // If currentNumber is 0, it implies a standalone ፻ or ፼, so treat it as 1 * multiplier.
            currentNumber = (currentNumber || 1) * value;

            // ፼ acts as a separator for large numbers. Add the completed segment to the total.
            if (value === 10000) {
                total += currentNumber;
                currentNumber = 0;
            }
        } else {
            // Add simple digit values (1-99)
            currentNumber += value;
        }
    }

    // Add any remaining part (for numbers that don't end in ፼)
    total += currentNumber; 
    return total;
}


/***/ },

/***/ "./node_modules/kenat/src/holidays.js"
/*!********************************************!*\
  !*** ./node_modules/kenat/src/holidays.js ***!
  \********************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   findHijriMonthRanges: () => (/* binding */ findHijriMonthRanges),
/* harmony export */   getHoliday: () => (/* binding */ getHoliday),
/* harmony export */   getHolidaysForYear: () => (/* binding */ getHolidaysForYear),
/* harmony export */   getHolidaysInMonth: () => (/* binding */ getHolidaysInMonth)
/* harmony export */ });
/* harmony import */ var _conversions_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./conversions.js */ "./node_modules/kenat/src/conversions.js");
/* harmony import */ var _constants_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./constants.js */ "./node_modules/kenat/src/constants.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./utils.js */ "./node_modules/kenat/src/utils.js");
/* harmony import */ var _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./errors/errorHandler.js */ "./node_modules/kenat/src/errors/errorHandler.js");
/* harmony import */ var _bahireHasab_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./bahireHasab.js */ "./node_modules/kenat/src/bahireHasab.js");






const fixedHolidays = {
    enkutatash: {
        month: 1,
        day: 1,
        tags: [_constants_js__WEBPACK_IMPORTED_MODULE_1__.HolidayTags.PUBLIC, _constants_js__WEBPACK_IMPORTED_MODULE_1__.HolidayTags.CULTURAL],
    },
    meskel: {
        month: 1,
        day: 17,
        tags: [_constants_js__WEBPACK_IMPORTED_MODULE_1__.HolidayTags.PUBLIC, _constants_js__WEBPACK_IMPORTED_MODULE_1__.HolidayTags.RELIGIOUS, _constants_js__WEBPACK_IMPORTED_MODULE_1__.HolidayTags.CHRISTIAN],
    },
    beherbehereseb: {
        month: 3,
        day: 29,
        tags: [_constants_js__WEBPACK_IMPORTED_MODULE_1__.HolidayTags.PUBLIC, _constants_js__WEBPACK_IMPORTED_MODULE_1__.HolidayTags.STATE],
    },
    gena: {
        month: 4,
        day: 29,
        tags: [_constants_js__WEBPACK_IMPORTED_MODULE_1__.HolidayTags.PUBLIC, _constants_js__WEBPACK_IMPORTED_MODULE_1__.HolidayTags.RELIGIOUS, _constants_js__WEBPACK_IMPORTED_MODULE_1__.HolidayTags.CHRISTIAN],
    },
    timket: {
        month: 5,
        day: 11,
        tags: [_constants_js__WEBPACK_IMPORTED_MODULE_1__.HolidayTags.PUBLIC, _constants_js__WEBPACK_IMPORTED_MODULE_1__.HolidayTags.RELIGIOUS, _constants_js__WEBPACK_IMPORTED_MODULE_1__.HolidayTags.CHRISTIAN],
    },
    martyrsDay: {
        month: 6,
        day: 12,
        tags: [_constants_js__WEBPACK_IMPORTED_MODULE_1__.HolidayTags.PUBLIC, _constants_js__WEBPACK_IMPORTED_MODULE_1__.HolidayTags.STATE],
    },
    adwa: { month: 6, day: 23, tags: [_constants_js__WEBPACK_IMPORTED_MODULE_1__.HolidayTags.PUBLIC, _constants_js__WEBPACK_IMPORTED_MODULE_1__.HolidayTags.STATE] },
    labour: { month: 8, day: 23, tags: [_constants_js__WEBPACK_IMPORTED_MODULE_1__.HolidayTags.PUBLIC, _constants_js__WEBPACK_IMPORTED_MODULE_1__.HolidayTags.STATE] },
    patriots: {
        month: 8,
        day: 27,
        tags: [_constants_js__WEBPACK_IMPORTED_MODULE_1__.HolidayTags.PUBLIC, _constants_js__WEBPACK_IMPORTED_MODULE_1__.HolidayTags.STATE],
    },
};

function findAllIslamicOccurrences(ethiopianYear, hijriMonth, hijriDay) {
    const startGregorianYear = (0,_conversions_js__WEBPACK_IMPORTED_MODULE_0__.toGC)(ethiopianYear, 1, 1).year;
    const endGregorianYear = (0,_conversions_js__WEBPACK_IMPORTED_MODULE_0__.toGC)(ethiopianYear, 13, 5).year;
    const occurrences = [];

    const checkGregorianYear = (gYear) => {
        const hijriYearAtStart = (0,_conversions_js__WEBPACK_IMPORTED_MODULE_0__.getHijriYear)(new Date(gYear, 0, 1));
        const hijriYearsToCheck = [hijriYearAtStart, hijriYearAtStart + 1];

        hijriYearsToCheck.forEach((hYear) => {
            const gregorianDate = (0,_conversions_js__WEBPACK_IMPORTED_MODULE_0__.hijriToGregorian)(
                hYear,
                hijriMonth,
                hijriDay,
                gYear
            );
            if (gregorianDate && gregorianDate.getFullYear() === gYear) {
                const ecDate = (0,_conversions_js__WEBPACK_IMPORTED_MODULE_0__.toEC)(
                    gregorianDate.getFullYear(),
                    gregorianDate.getMonth() + 1,
                    gregorianDate.getDate()
                );
                if (ecDate.year === ethiopianYear) {
                    occurrences.push({
                        gregorian: {
                            year: gregorianDate.getFullYear(),
                            month: gregorianDate.getMonth() + 1,
                            day: gregorianDate.getDate(),
                        },
                        ethiopian: ecDate,
                    });
                }
            }
        });
    };

    checkGregorianYear(startGregorianYear);
    if (startGregorianYear !== endGregorianYear) {
        checkGregorianYear(endGregorianYear);
    }

    return Array.from(
        new Map(
            occurrences.map((item) => [JSON.stringify(item.ethiopian), item])
        ).values()
    );
}

/**
 * Finds the start and end dates of a specific Hijri month that falls within an Ethiopian year.
 * @param {number} ethiopianYear - The Ethiopian year.
 * @param {number} hijriMonth - The Hijri month to find (e.g., 9 for Ramadan).
 * @returns {Array<{start: Kenat, end: Kenat}>} An array of start/end date ranges.
 */
function findHijriMonthRanges(ethiopianYear, hijriMonth) {
    const startGregorianYear = (0,_conversions_js__WEBPACK_IMPORTED_MODULE_0__.toGC)(ethiopianYear, 1, 1).year;
    const endGregorianYear = (0,_conversions_js__WEBPACK_IMPORTED_MODULE_0__.toGC)(ethiopianYear, 13, 5).year;
    const ranges = [];

    const findRangeInGregorianYear = (gYear) => {
        const hijriYearAtStart = (0,_conversions_js__WEBPACK_IMPORTED_MODULE_0__.getHijriYear)(new Date(gYear, 0, 1));
        const hijriYearsToCheck = [
            hijriYearAtStart - 1,
            hijriYearAtStart,
            hijriYearAtStart + 1,
        ];

        for (const hYear of hijriYearsToCheck) {
            const startDateGregorian = (0,_conversions_js__WEBPACK_IMPORTED_MODULE_0__.hijriToGregorian)(hYear, hijriMonth, 1, gYear);
            if (!startDateGregorian) continue;

            const nextMonth = hijriMonth === 12 ? 1 : hijriMonth + 1;
            const nextYear = hijriMonth === 12 ? hYear + 1 : hYear;
            let endDateGregorian;

            const endDateCandidate =
                (0,_conversions_js__WEBPACK_IMPORTED_MODULE_0__.hijriToGregorian)(nextYear, nextMonth, 1, gYear) ||
                (0,_conversions_js__WEBPACK_IMPORTED_MODULE_0__.hijriToGregorian)(nextYear, nextMonth, 1, gYear + 1);
            if (endDateCandidate) {
                endDateGregorian = new Date(endDateCandidate.getTime() - 86400000);
            } else {
                continue;
            }

            const startEC = (0,_conversions_js__WEBPACK_IMPORTED_MODULE_0__.toEC)(
                startDateGregorian.getFullYear(),
                startDateGregorian.getMonth() + 1,
                startDateGregorian.getDate()
            );
            const endEC = (0,_conversions_js__WEBPACK_IMPORTED_MODULE_0__.toEC)(
                endDateGregorian.getFullYear(),
                endDateGregorian.getMonth() + 1,
                endDateGregorian.getDate()
            );

            if (startEC.year === ethiopianYear || endEC.year === ethiopianYear) {
                ranges.push({
                    start: startEC,
                    end: endEC,
                });
            }
        }
    };

    findRangeInGregorianYear(startGregorianYear);
    if (startGregorianYear !== endGregorianYear) {
        findRangeInGregorianYear(endGregorianYear);
    }

    const uniqueRanges = Array.from(new Map(ranges.map(item => [`${item.start.year}/${item.start.month}/${item.start.day}`, item])).values());
    return uniqueRanges;
}

const getAllMoulidDates = (year) => findAllIslamicOccurrences(year, 3, 12);
const getAllEidFitrDates = (year) => findAllIslamicOccurrences(year, 10, 1);
const getAllEidAdhaDates = (year) => findAllIslamicOccurrences(year, 12, 10);

function getHoliday(holidayKey, ethYear, options = {}) {
    (0,_utils_js__WEBPACK_IMPORTED_MODULE_2__.validateNumericInputs)("getHoliday", { ethYear });
    const { lang = "amharic" } = options;

    const info = _constants_js__WEBPACK_IMPORTED_MODULE_1__.holidayInfo[holidayKey];
    if (!info) return null;

    const name = info?.name?.[lang] || info?.name?.english;
    const description = info?.description?.[lang] || info?.description?.english;

    if (fixedHolidays[holidayKey]) {
        const rules = fixedHolidays[holidayKey];
        return {
            key: holidayKey,
            tags: rules.tags,
            movable: false,
            name,
            description,
            ethiopian: { year: ethYear, month: rules.month, day: rules.day },
        };
    }

    const tewsakKey = _constants_js__WEBPACK_IMPORTED_MODULE_1__.keyToTewsakMap[holidayKey];
    if (tewsakKey) {
        const date = (0,_bahireHasab_js__WEBPACK_IMPORTED_MODULE_4__.getMovableHoliday)(tewsakKey, ethYear);
        return {
            key: holidayKey,
            tags: _constants_js__WEBPACK_IMPORTED_MODULE_1__.movableHolidays[holidayKey].tags,
            movable: true,
            name,
            description,
            ethiopian: date,
            gregorian: (0,_conversions_js__WEBPACK_IMPORTED_MODULE_0__.toGC)(date.year, date.month, date.day),
        };
    }

    let muslimDateData;
    if (holidayKey === "eidFitr") muslimDateData = getAllEidFitrDates(ethYear)[0];
    else if (holidayKey === "eidAdha")
        muslimDateData = getAllEidAdhaDates(ethYear)[0];
    else if (holidayKey === "moulid")
        muslimDateData = getAllMoulidDates(ethYear)[0];

    if (muslimDateData) {
        return {
            key: holidayKey,
            tags: _constants_js__WEBPACK_IMPORTED_MODULE_1__.movableHolidays[holidayKey].tags,
            movable: true,
            name,
            description,
            ethiopian: muslimDateData.ethiopian,
            gregorian: muslimDateData.gregorian,
        };
    }

    return null;
}

function getHolidaysInMonth(ethYear, ethMonth, options = {}) {
    (0,_utils_js__WEBPACK_IMPORTED_MODULE_2__.validateNumericInputs)("getHolidaysInMonth", { ethYear, ethMonth });
    if (ethMonth < 1 || ethMonth > 13) {
        throw new _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_3__.InvalidInputTypeError(
            "getHolidaysInMonth",
            "ethMonth",
            "number between 1 and 13",
            ethMonth
        );
    }
    const { lang = "amharic", filter = null } = options;

    const allHolidaysForMonth = [];
    const allHolidayKeys = Object.keys(_constants_js__WEBPACK_IMPORTED_MODULE_1__.holidayInfo);

    allHolidayKeys.forEach((key) => {
        const holiday = getHoliday(key, ethYear, { lang });
        if (holiday && holiday.ethiopian.month === ethMonth) {
            allHolidaysForMonth.push(holiday);
        }
    });

    // Handle cases where Islamic holidays occur twice
    const muslimHolidays = [
        ...getAllMoulidDates(ethYear).map((d) => ({ ...d, key: "moulid" })),
        ...getAllEidFitrDates(ethYear).map((d) => ({ ...d, key: "eidFitr" })),
        ...getAllEidAdhaDates(ethYear).map((d) => ({ ...d, key: "eidAdha" })),
    ];

    muslimHolidays.forEach((data) => {
        if (data.ethiopian.month === ethMonth) {
            const info = _constants_js__WEBPACK_IMPORTED_MODULE_1__.holidayInfo[data.key];
            const holidayObj = {
                key: data.key,
                tags: _constants_js__WEBPACK_IMPORTED_MODULE_1__.movableHolidays[data.key].tags,
                movable: true,
                name: info?.name?.[lang] || info?.name?.english,
                description: info?.description?.[lang] || info?.description?.english,
                ethiopian: data.ethiopian,
                gregorian: data.gregorian,
            };
            // Avoid duplicates from the getHoliday call
            if (
                !allHolidaysForMonth.some(
                    (h) =>
                        JSON.stringify(h.ethiopian) === JSON.stringify(holidayObj.ethiopian)
                )
            ) {
                allHolidaysForMonth.push(holidayObj);
            }
        }
    });

    const filterTags = filter
        ? Array.isArray(filter)
            ? filter
            : [filter]
        : null;

    const finalHolidays = filterTags
        ? allHolidaysForMonth.filter((holiday) =>
            holiday.tags.some((tag) => filterTags.includes(tag))
        )
        : allHolidaysForMonth;

    finalHolidays.sort((a, b) => a.ethiopian.day - b.ethiopian.day);
    return finalHolidays;
}

function getHolidaysForYear(ethYear, options = {}) {
    (0,_utils_js__WEBPACK_IMPORTED_MODULE_2__.validateNumericInputs)("getHolidaysForYear", { ethYear });
    const { lang = "amharic", filter = null } = options;

    const allHolidaysForYear = [];

    // Process all fixed and Christian movable holidays
    const singleOccurrenceKeys = Object.keys(fixedHolidays).concat(
        Object.keys(_constants_js__WEBPACK_IMPORTED_MODULE_1__.keyToTewsakMap)
    );
    singleOccurrenceKeys.forEach((key) => {
        const holiday = getHoliday(key, ethYear, { lang });
        if (holiday) {
            allHolidaysForYear.push(holiday);
        }
    });

    // Process all occurrences of Islamic holidays
    const addMuslimHolidays = (key, dateArray) => {
        dateArray.forEach((data) => {
            const info = _constants_js__WEBPACK_IMPORTED_MODULE_1__.holidayInfo[key];
            allHolidaysForYear.push({
                key,
                tags: _constants_js__WEBPACK_IMPORTED_MODULE_1__.movableHolidays[key].tags,
                movable: true,
                name: info?.name?.[lang] || info?.name?.english,
                description: info?.description?.[lang] || info?.description?.english,
                ethiopian: data.ethiopian,
                gregorian: data.gregorian,
            });
        });
    };

    addMuslimHolidays("moulid", getAllMoulidDates(ethYear));
    addMuslimHolidays("eidFitr", getAllEidFitrDates(ethYear));
    addMuslimHolidays("eidAdha", getAllEidAdhaDates(ethYear));

    const filterTags = filter
        ? Array.isArray(filter)
            ? filter
            : [filter]
        : null;

    const finalHolidays = filterTags
        ? allHolidaysForYear.filter((holiday) =>
            holiday.tags.some((tag) => filterTags.includes(tag))
        )
        : allHolidaysForYear;

    finalHolidays.sort((a, b) => {
        if (a.ethiopian.month !== b.ethiopian.month) {
            return a.ethiopian.month - b.ethiopian.month;
        }
        return a.ethiopian.day - b.ethiopian.day;
    });

    return finalHolidays;
}


/***/ },

/***/ "./node_modules/kenat/src/index.js"
/*!*****************************************!*\
  !*** ./node_modules/kenat/src/index.js ***!
  \*****************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   HolidayNames: () => (/* reexport safe */ _constants_js__WEBPACK_IMPORTED_MODULE_7__.HolidayNames),
/* harmony export */   HolidayTags: () => (/* reexport safe */ _constants_js__WEBPACK_IMPORTED_MODULE_7__.HolidayTags),
/* harmony export */   MonthGrid: () => (/* reexport safe */ _MonthGrid_js__WEBPACK_IMPORTED_MODULE_2__.MonthGrid),
/* harmony export */   Time: () => (/* reexport safe */ _Time_js__WEBPACK_IMPORTED_MODULE_6__.Time),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   diffBreakdown: () => (/* reexport safe */ _dayArithmetic_js__WEBPACK_IMPORTED_MODULE_1__.diffBreakdown),
/* harmony export */   getBahireHasab: () => (/* reexport safe */ _bahireHasab_js__WEBPACK_IMPORTED_MODULE_8__.getBahireHasab),
/* harmony export */   getFastingDays: () => (/* reexport safe */ _fasting_js__WEBPACK_IMPORTED_MODULE_9__.getFastingDays),
/* harmony export */   getFastingInfo: () => (/* reexport safe */ _fasting_js__WEBPACK_IMPORTED_MODULE_9__.getFastingInfo),
/* harmony export */   getFastingPeriod: () => (/* reexport safe */ _fasting_js__WEBPACK_IMPORTED_MODULE_9__.getFastingPeriod),
/* harmony export */   getHoliday: () => (/* reexport safe */ _holidays_js__WEBPACK_IMPORTED_MODULE_5__.getHoliday),
/* harmony export */   getHolidaysForYear: () => (/* reexport safe */ _holidays_js__WEBPACK_IMPORTED_MODULE_5__.getHolidaysForYear),
/* harmony export */   getHolidaysInMonth: () => (/* reexport safe */ _holidays_js__WEBPACK_IMPORTED_MODULE_5__.getHolidaysInMonth),
/* harmony export */   monthNames: () => (/* reexport safe */ _constants_js__WEBPACK_IMPORTED_MODULE_7__.monthNames),
/* harmony export */   toArabic: () => (/* reexport safe */ _geezConverter_js__WEBPACK_IMPORTED_MODULE_4__.toArabic),
/* harmony export */   toEC: () => (/* reexport safe */ _conversions_js__WEBPACK_IMPORTED_MODULE_3__.toEC),
/* harmony export */   toGC: () => (/* reexport safe */ _conversions_js__WEBPACK_IMPORTED_MODULE_3__.toGC),
/* harmony export */   toGeez: () => (/* reexport safe */ _geezConverter_js__WEBPACK_IMPORTED_MODULE_4__.toGeez)
/* harmony export */ });
/* harmony import */ var _Kenat_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Kenat.js */ "./node_modules/kenat/src/Kenat.js");
/* harmony import */ var _dayArithmetic_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./dayArithmetic.js */ "./node_modules/kenat/src/dayArithmetic.js");
/* harmony import */ var _MonthGrid_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./MonthGrid.js */ "./node_modules/kenat/src/MonthGrid.js");
/* harmony import */ var _conversions_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./conversions.js */ "./node_modules/kenat/src/conversions.js");
/* harmony import */ var _geezConverter_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./geezConverter.js */ "./node_modules/kenat/src/geezConverter.js");
/* harmony import */ var _holidays_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./holidays.js */ "./node_modules/kenat/src/holidays.js");
/* harmony import */ var _Time_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./Time.js */ "./node_modules/kenat/src/Time.js");
/* harmony import */ var _constants_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./constants.js */ "./node_modules/kenat/src/constants.js");
/* harmony import */ var _bahireHasab_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./bahireHasab.js */ "./node_modules/kenat/src/bahireHasab.js");
/* harmony import */ var _fasting_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./fasting.js */ "./node_modules/kenat/src/fasting.js");












// Default export is the Kenat class directly
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_Kenat_js__WEBPACK_IMPORTED_MODULE_0__.Kenat);

// Named exports for the conversion functions



/***/ },

/***/ "./node_modules/kenat/src/nigs.js"
/*!****************************************!*\
  !*** ./node_modules/kenat/src/nigs.js ***!
  \****************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   orthodoxMonthlydays: () => (/* binding */ orthodoxMonthlydays)
/* harmony export */ });
const orthodoxMonthlydays = {
  ledeta_mariam: {
    key: "ledeta_mariam",
    name: {
      english: "Ldata Mariam, The nativity of Our Holy Mother Virgin Mariam",
      amharic: "ልደታ ማርያም",
    },
    description: {
      english: "Commemoration of the birth of St. Mary.",
      amharic: "የቅድስት ድንግል ማርያም ልደት መታሰቢያ።",
    },
    recuringDate: 1,
    major: true,
    negs: 9,
  },
  archangel_raguel: {
    key: "archangel_raguel",
    name: {
      english: "Archangel Raguel",
      amharic: "ራጉኤል",
    },
    description: {
      english: "Commemoration of Archangel Raguel.",
      amharic: "የመላኩ ራጉኤል መታሰቢያ።",
    },
    recuringDate: 1,
    major: true,
    negs: null,
  },
  bartholomew_the_apostle: {
    key: "bartholomew_the_apostle",
    name: {
      english: "Bartholomew the Apostle",
      amharic: "ሐዋርያው በርተሎሜዎስ",
    },
    description: {
      english: "Commemoration of Bartholomew the Apostle.",
      amharic: "የሐዋርያው በርተሎሜዎስ መታሰቢያ።",
    },
    recuringDate: 1,
    major: true,
    negs: null,
  },
  prophet_elijah_ginbot: {
    key: "prophet_elijah_ginbot",
    name: {
      english: "Prophet Elijah",
      amharic: "ነብዩ ኤልያስ",
    },
    description: {
      english: "Commemoration of Prophet Elijah.",
      amharic: "የነብዩ ኤልያስ መታሰቢያ።",
    },
    recuringDate: 1,
    major: true,
    negs: 4,
  },
  kidus_yohannes: {
    key: "kidus_yohannes",
    name: {
      english: "Kidus Yohannes",
      amharic: "ቅዱስ ዮሐንስ",
    },
    description: {
      english: "Commemoration of Kidus Yohannes.",
      amharic: "የቅዱስ ዮሐንስ መታሰቢያ።",
    },
    recuringDate: 1,
    major: false,
    negs: 1,
  },


  abba_guba: {
    key: "abba_guba",
    name: {
      english: "Abba Guba, one of the Nine Saints",
      amharic: "አባ ጉባ",
    },
    description: {
      english: "Commemoration of Abba Guba, one of the Nine Saints.",
      amharic: "ከዘጠኙ ቅዱሳን አንዱ የአባ ጉባ መታሰቢያ።",
    },
    recuringDate: 2,
    major: true,
    negs: null,
  },

  thaddeus_the_apostle: {
    name: {
      english: "Thaddeus the Apostle",
      amharic: "ሐዋርያው ታድዮስ",
    },
    recuringDate: 2,
    defaultDescription: {
        english: "Commemoration of Thaddeus the Apostle.",
        amharic: "ሐዋርያው ታድዮስ መታሰቢያ",
    },
    events: [
      {
        key: "thaddeus_the_apostle_major",
        description: { english: "Commemoration of Thaddeus the Apostle.", amharic: "የሐዋርያው ታድዮስ መታሰቢያ።" },
        major: true,
        negs: 11,
      },
      {
        key: "thaddeus_apostle_minor",
        description: { english: "Commemoration of Thaddeus the Apostle.", amharic: "የሐዋርያው ታድዮስ መታሰቢያ።" },
        major: false,
        negs: 13,
      }
    ]
  },

  st_john_the_baptist_martyrdom: {
    key: "st_john_the_baptist_martyrdom",
    name: {
      english: "The Martyrdom (Beheading) of St. John the Baptist",
      amharic: "የቅዱስ ዮሐንስ መጥምቅ አንገት መቁረጥ",
    },
    description: {
      english:
        "Commemoration of the Martyrdom (Beheading) of St. John the Baptist.",
      amharic: "የቅዱስ ዮሐንስ መጥምቅ አንገት መቁረጥ መታሰቢያ።",
    },
    recuringDate: 2,
    major: false,
    negs: 1,
  },

  beata: {
    key: "beata",
    name: {
      english:
        "Beata: The Entrance of the three years old Virgin Mariam into the Temple",
      amharic: "በአታለማርያም",
    },
    description: {
      english: "Commemoration of St. Mary's entrance into the Temple.",
      amharic: "የቅድስት ድንግል ማርያም ወደ ቤተመቅደስ መግባት መታሰቢያ።",
    },
    recuringDate: 3,
    major: true,
    negs: 4,
  },
  abune_zena_markos: {
    key: "abune_zena_markos",
    name: {
      english: "Abune Zena Markos",
      amharic: "አቡነ ዜና ማርቆስ",
    },
    description: {
      english: "Commemoration of Abune Zena Markos.",
      amharic: "የአቡነ ዜና ማርቆስ መታሰቢያ።",
    },
    recuringDate: 3,
    major: true,
    negs: null,
  },
  archangel_phanuel: {
    key: "archangel_phanuel",
    name: {
      english: "Archangel Phanuel",
      amharic: "ቅዱስ ፋኑኤል",
    },
    description: {
      english: "Commemoration of Archangel Phanuel.",
      amharic: "የመላኩ ፋኑኤል መታሰቢያ።",
    },
    recuringDate: 3,
    major: true,
    negs: 13,
  },
  saint_neakuto_leab: {
    key: "saint_neakuto_leab",
    name: {
      english: "Saint Neakuto Leab",
      amharic: "ቅዱስ ነአኩቶ ለአብ",
    },
    description: {
      english: "Commemoration of Saint Neakuto Leab.",
      amharic: "የቅዱስ ነአኩቶ ለአብ መታሰቢያ።",
    },
    recuringDate: 3,
    major: true,
    negs: null,
  },

  johannis_welde_negedguad: {
    key: "johannis_welde_negedguad",
    name: {
      english: "John the son of the Thunder (Yohannis Welde Negedguad)",
      amharic: "ዮሐንስ ወልደ ነጎድጓድ",
    },
    description: {
      english: "Commemoration of John the son of the Thunder.",
      amharic: "የዮሐንስ ወልደ ነጎድጓድ መታሰቢያ።",
    },
    recuringDate: 4,
    major: true,
    negs: 5,
  },

  andrew_the_apostle: {
    key: "andrew_the_apostle",
    name: {
      english: "Andrew the Apostle",
      amharic: "ሐዋርያው እንድርያስ",
    },
    description: {
      english: "Commemoration of Andrew the Apostle.",
      amharic: "የሐዋርያው እንድርያስ መታሰቢያ።",
    },
    recuringDate: 4,
    major: true,
    negs: 4,
  },

  petros_we_paulos: {
    key: "petros_we_paulos",
    name: {
      english: "Petros we Paulos (Peter and Paul)",
      amharic: "ጴጥሮስወ ጳውሎስ",
    },
    description: {
      english: "Commemoration of Saints Peter and Paul.",
      amharic: "የቅዱሳን ጴጥሮስና ጳውሎስ መታሰቢያ።",
    },
    recuringDate: 5,
    major: true,
    negs: 11,
  },
  abuna_gebre_menfes_kidus: {
    key: "abuna_gebre_menfes_kidus",
    name: {
      english: "Abuna Gebre Menfes Kidus",
      amharic: "ገብረ መንፈስ ቅዱስ",
    },
    description: {
      english: "Commemoration of Abuna Gebre Menfes Kidus.",
      amharic: "የአቡነ ገብረ መንፈስ ቅዱስ መታሰቢያ።",
    },
    recuringDate: 5,
    major: true,
    negs: 2,
  },
  abune_arone: {
    key: "abune_arone",
    name: {
      english: "Abune Arone",
      amharic: "አቡነ አሮን",
    },
    description: {
      english: "Commemoration of Abune Arone.",
      amharic: "የአቡነ አሮን መታሰቢያ።",
    },
    recuringDate: 5,
    major: true,
    negs: null,
  },

  iyyasu: {
    key: "iyyasu",
    name: {
      english: "Iyyasus",
      amharic: "ኢየሱስ",
    },
    description: {
      english: "Commemoration of Iyyasus.",
      amharic: "የኢየሱስ መታሰቢያ።",
    },
    recuringDate: 6,
    major: true,
    negs: 5,
  },
  dabra_quesqam_mariam: {
    key: "dabra_quesqam_mariam",
    name: {
      english: "Dabra Quesqam Mariam",
      amharic: "ቁስቋም ማርያም",
    },
    description: {
      english: "Commemoration of Dabra Quesqam Mariam.",
      amharic: "የቁስቋም ማርያም መታሰቢያ።",
    },
    recuringDate: 6,
    major: true,
    negs: 3,
  },
  saint_arsema: {
    key: "saint_arsema",
    name: {
      english: "Saint Arsema",
      amharic: "አርሴማ",
    },
    description: {
      english: "Commemoration of Saint Arsema.",
      amharic: "የቅድስት አርሴማ መታሰቢያ።",
    },
    recuringDate: 6,
    major: true,
    negs: 4,
  },

  holy_trinity: {
    key: "holy_trinity",
    name: {
      english: "Holy Trinity",
      amharic: "አጋዕዝተ አለም ስላሴ",
    },
    description: {
      english: "Commemoration of the Holy Trinity.",
      amharic: "የአጋዕዝተ ዓለም ስላሴ መታሰቢያ።",
    },
    recuringDate: 7,
    major: true,
    negs: 5,
  },

  cherubim: {
    key: "cherubim",
    name: {
      english: "Cherubim (Four Living Creatures)",
      amharic: "ኪሩቤል አርባእቱ እንስሳ",
    },
    description: {
      english: "Commemoration of the Cherubim, the four living creatures.",
      amharic: "የኪሩቤል አርባእቱ እንስሳ መታሰቢያ።",
    },
    recuringDate: 8,
    major: true,
    negs: 3,
  },
  saint_matthias_apostle: {
    key: "saint_matthias_apostle",
    name: {
      english: "Saint Matthias the Apostle",
      amharic: "ሐዋርያው ማትያስ",
    },
    description: {
      english: "Commemoration of Saint Matthias the Apostle.",
      amharic: "የሐዋርያው ማትያስ መታሰቢያ።",
    },
    recuringDate: 8,
    major: true,
    negs: 7,
  },
  abune_kiros: {
    key: "abune_kiros",
    name: {
      english: "Abune Kiros",
      amharic: "አቡነ ኪሮስ",
    },
    description: {
      english: "Commemoration of Abune Kiros.",
      amharic: "የአቡነ ኪሮስ መታሰቢያ።",
    },
    recuringDate: 8,
    major: true,
    negs: 3,
  },
  abba_banuda: {
    key: "abba_banuda",
    name: {
      english: "Abba Banuda",
      amharic: "አባ ባኑዳ",
    },
    description: {
      english: "Commemoration of Abba Banuda.",
      amharic: "የአባ ባኑዳ መታሰቢያ።",
    },
    recuringDate: 8,
    major: false,
    negs: null,
  },

  saint_thomas_apostle: {
    key: "saint_thomas_apostle",
    name: {
      english: "Saint Thomas the Apostle",
      amharic: "ሐዋርያው ቶማስ",
    },
    description: {
      english: "Commemoration of Saint Thomas the Apostle.",
      amharic: "የሐዋርያው ቶማስ መታሰቢያ።",
    },
    recuringDate: 9,
    major: true,
    negs: 2,
  },
  abune_isitinifase_kirisitosi: {
    key: "abune_isitinifase_kirisitosi",
    name: {
      english: "Abune Isitinifase Kirisitosi",
      amharic: "አቡነ እስትንፋሰ ክርስቶስ",
    },
    description: {
      english: "Commemoration of Abune Isitinifase Kirisitosi.",
      amharic: "የአቡነ እስትንፋሰ ክርስቶስ መታሰቢያ።",
    },
    recuringDate: 9,
    major: true,
    negs: null,
  },
  three_eighteen_holy_fathers_nice: {
    key: "three_eighteen_holy_fathers_nice",
    name: {
      english: "The 318 holy fathers assembled in the city of Nice",
      amharic: "ሰልስቱ ምዕት",
    },
    description: {
      english:
        "Commemoration of the 318 holy fathers assembled in the city of Nice.",
      amharic: "በኒቂያ ከተማ የተሰበሰቡት 318 ቅዱሳን አባቶች መታሰቢያ።",
    },
    recuringDate: 9,
    major: true,
    negs: null,
  },

  holy_cross: {
    key: "holy_cross",
    name: {
      english: "Holy Cross (Masqal)",
      amharic: "መስቀለ ክርስቶስ",
    },
    description: {
      english:
        "Commemoration of the Holy Cross (Masqal)/the finding of true cross.",
      amharic: "የመስቀለ ክርስቶስ መታሰቢያ።",
    },
    recuringDate: 10,
    major: true,
    negs: 7,
  },
  tsedeniya_mariyami: {
    key: "tsedeniya_mariyami",
    name: {
      english: "Ts'edeniya Mariyami",
      amharic: "ፀደንያ ማርያም",
    },
    description: {
      english: "Commemoration of Ts'edeniya Mariyami.",
      amharic: "የፀደንያ ማርያም መታሰቢያ።",
    },
    recuringDate: 10,
    major: true,
    negs: 1,
  },
  simon_the_zealot: {
    key: "simon_the_zealot",
    name: {
      english: "Simon the Zealot",
      amharic: "ስምኦን ቀኖናዊ ሐዋርያ",
    },
    description: {
      english: "Commemoration of Simon the Zealot.",
      amharic: "የስምኦን ቀኖናዊ ሐዋርያ መታሰቢያ።",
    },
    recuringDate: 10,
    major: true,
    negs: 11,
  },

  saint_hanna: {
    key: "saint_hanna",
    name: {
      english: "Saint Hanna, the mother of our holy Mother",
      amharic: "ሐና",
    },
    description: {
      english: "Commemoration of Saint Hanna, the mother of Our Holy Mother.",
      amharic: "የቅድስት ሐና (የእመቤታችን እናት) መታሰቢያ።",
    },
    recuringDate: 11,
    major: true,
    negs: 11,
  },
  saint_joachim: {
    key: "saint_joachim",
    name: {
      english: "Saint Joachim, the father of our holy Mother",
      amharic: "ኢያቄም",
    },
    description: {
      english: "Commemoration of Saint Joachim, the father of Our Holy Mother.",
      amharic: "የቅዱስ ኢያቄም (የእመቤታችን አባት) መታሰቢያ።",
    },
    recuringDate: 11,
    major: false,
    negs: null,
  },
  saint_yared: {
    key: "saint_yared",
    name: {
      english: "Saint Yared",
      amharic: "ቅዱስ ያሬድ",
    },
    description: {
      english: "Commemoration of Saint Yared.",
      amharic: "የቅዱስ ያሬድ መታሰቢያ።",
    },
    recuringDate: 11,
    major: true,
    negs: 9,
  },
  abune_hara: {
    key: "abune_hara",
    name: {
      english: "Abune Hara",
      amharic: "አቡነ ሐራ",
    },
    description: {
      english: "Commemoration of Abune Hara.",
      amharic: "የአቡነ ሐራ መታሰቢያ።",
    },
    recuringDate: 11,
    major: false,
    negs: null,
  },

  archangel_michael: {
    key: "archangel_michael",
    name: {
      english: "Archangel Michael",
      amharic: "ቅዱስ ሚካኤል",
    },
    description: {
      english: "Commemoration of Archangel Michael.",
      amharic: "የቅዱስ ሚካኤል መታሰቢያ።",
    },
    recuringDate: 12,
    major: true,
    negs: [3, 12],
  },
  matthew_apostle: {
    key: "matthew_apostle",
    name: {
      english: "Matthew the Apostle",
      amharic: "ሐዋርያ ማቴዎስ",
    },
    description: {
      english: "Commemoration of Matthew the Apostle.",
      amharic: "የሐዋርያ ማቴዎስ መታሰቢያ።",
    },
    recuringDate: 12,
    major: true,
    negs: null,
  },
  abba_samuel_waldeba: {
    key: "abba_samuel_waldeba",
    name: {
      english: "Abba Samuel from Waldeba",
      amharic: "አባ ሳሙኤል",
    },
    description: {
      english: "Commemoration of Abba Samuel from Waldeba.",
      amharic: "ከዋልድባ የአባ ሳሙኤል መታሰቢያ።",
    },
    recuringDate: 12,
    major: true,
    negs: 4,
  },

  god_the_father: {
    key: "god_the_father",
    name: {
      english: "Egziabher Abe (God the Father)",
      amharic: "እግዚአብሔር አብ",
    },
    description: {
      english: "Commemoration of God the Father.",
      amharic: "የእግዚአብሔር አብ መታሰቢያ።",
    },
    recuringDate: 13,
    major: true,
    negs: 3,
  },
  archangel_raphael: {
    key: "archangel_raphael",
    name: {
      english: "Archangel Raphael",
      amharic: "ቅዱስ ሩፋኤል",
    },
    description: {
      english: "Commemoration of Archangel Raphael.",
      amharic: "የቅዱስ ሩፋኤል መታሰቢያ።",
    },
    recuringDate: 13,
    major: true,
    negs: 4,
  },
  saint_abba_zara_buruk: {
    key: "saint_abba_zara_buruk",
    name: {
      english: "Saint Abba Zar'a-Buruk",
      amharic: "አቡነ ዘርአ ብሩክ",
    },
    description: {
      english:
        "Commemoration of Saint Abba Zar'a-Buruk-departed from this world.",
      amharic: "የቅዱስ አባ ዘርአ ብሩክ እረፍታቸው መታሰቢያ።",
    },
    recuringDate: 13,
    major: true,
    negs: 5,
  },

  // 14. Abuna Aragwi
  abuna_aragwi: {
    key: "abuna_aragwi",
    name: {
      english: "Abuna Aragwi-one of the Nine Saints",
      amharic: "አቡነ አረጋዊ ",
    },
    description: {
      english: "Commemoration of Abuna Aragwi, one of the Nine Saints",
      amharic: "ከዘጠኙ ቅዱሳን አንዱ የአቡነ አረጋዊ መታሰቢያ።",
    },
    recuringDate: 14,
    major: true,
    negs: 2,
  },
  gabra_krestos_the_hermit: {
    key: "gabra_krestos_the_hermit",
    name: {
      english: "Gabra Krestos the hermit",
      amharic: "ገብረ ክርስቶስ/ገብረ መርአዊ",
    },
    description: {
      english: "Commemoration of  Gabra Krestos the hermit.",
      amharic: "የገብረ ክርስቶስ ገዳማዊ መታሰቢያ።",
    },
    recuringDate: 14,
    major: true,
    negs: 9,
  },

  cyriacus_julietta: {
    key: "cyriacus_julietta",
    name: {
      english: "St. Cyriacus and St. Julietta",
      amharic: "ቂርቆስና እየሉጣ",
    },
    description: {
      english: "Commemoration of St. Cyriacus and St. Julietta.",
      amharic: "የቅዱስ ቂርቆስና የቅድስት እየሉጣ መታሰቢያ።",
    },
    recuringDate: 15,
    major: true,
    negs: [11, 5],
  },
  saint_stefanos_migration_of_his_body: {
    key: "saint_stefanos_migration_of_his_body",
    name: {
      english: "Saint Stefanos",
      amharic: "ቅዱስ እስጢፋኖስ ",
    },
    description: {
      english:
        "Commemoration  of Saint Estifanos the First Martyr migration of his body",
      amharic: "የቅዱስ እስጢፋኖስ ሰማዕት (ቀዳሚ ሰማዕትና ሊቀ ዲያቆናት) አካል ሽግግራቸው መታሰቢያ",
    },
    recuringDate: 15,
    major: false,
    negs: null,
  },

  kidane_meheret: {
    key: "kidane_meheret",
    name: {
      english: "Kidane Meheret - Our Lady, Covenant of Mercy",
      amharic: "ኪዳነ ምህረት",
    },
    description: {
      english: "Commemoration of Kidane Meheret (Covenant of Mercy).",
      amharic: "የኪዳነ ምህረት መታሰቢያ።",
    },
    recuringDate: 16,
    major: true,
    negs: [12, 6],
  },
  johannis_welde_negedguad_erget: {
    key: "johannis_welde_negedguad_16",
    name: {
      english: "John the son of the Thunder (Yohannis Welde Negedguad)",
      amharic: "ዮሐንስ ወልደ ነጎድጓድ",
    },
    description: {
      english:
        "Commemoration of John, the Son of Thunder his taken away to heaven.",
      amharic: "የዮሐንስ ወልደ ነጎድጓድ ወደ ሰማይ መውሰዳቸው መታሰቢያ።",
    },
    recuringDate: 16,
    major: false,
    negs: 11,
  },

  saint_stefanos: {
    key: "saint_stefanos",
    name: {
      english:
        "Saint Stefanos (Stephen the Martyr) - the First Martyr and Archdeacon)",
      amharic: "ቅዱስ እስጢፋኖስ ፣ ሐዋርያውያዕቆብ ወልደ ዘብዲዮስ ፣ አባ ገሪማ",
    },
    description: {
      english:
        "Commemoration of Saint Stephen the Martyr (First Martyr and Archdeacon) ordination date",
      amharic: "የቅዱስ እስጢፋኖስ ሰማዕት (ቀዳሚ ሰማዕትና ሊቀ ዲያቆናት)  የክህነት ዘመቻቸው መታሰቢያ",
    },
    recuringDate: 17,
    major: true,
    negs: 2,
  },
  james_the_apostle_17: {
    key: "james_the_apostle_17",
    name: {
      english: " James the apostle",
      amharic: " ሐዋርያው ያዕቆብ ወልደ ዘብዲዮስ",
    },
    description: {
      english: "Commemoration of James the Apostle.",
      amharic: "የሐዋርያው ያዕቆብ ወልደ ዘብዲዮስ መታሰቢያ።",
    },
    recuringDate: 17,
    major: true,
    negs: 8,
  },
  abba_gerima: {
    key: "abba_gerima",
    name: {
      english: "Abba Gerima (one of the Nine saints)",
      amharic: "አባ ገሪማ",
    },
    description: {
      english: "Commemoration of  Abba Gerima (one of the Nine Saints).",
      amharic: "የአባ ገሪማ (ከዘጠኙ ቅዱሳን አንዱ) መታሰቢያ።",
    },
    recuringDate: 17,
    major: true,
    negs: null,
  },

  philip_the_apostle: {
    key: "philip_the_apostle",
    name: {
      english: "Philip the Apostle /Abune Ewostatewos",
      amharic: "ሐዋርያው ፊሊጶስ ",
    },
    description: {
      english: "Commemoration of Philip the Apostle.",
      amharic: "የሐዋርያው ፊሊጶስ መታሰቢያ።",
    },
    recuringDate: 18,
    major: true,
    negs: 3,
  },
  abune_ewostatewos: {
    key: "abune_ewostatewos",
    name: {
      english: "Abune_Ewostatewos",
      amharic: "አቡነ ኢዩስጣቲዮስ",
    },
    description: {
      english: "Commemoration of  Abune Ewostatewos.",
      amharic: "የአቡነ ኢዩስጣቲዮስ መታሰቢያ።",
    },
    recuringDate: 18,
    major: true,
    negs: 1,
  },
  saint_georgis_scattering_of_his_bone: {
    key: "saint_georgis_scattering_of_his_bone",
    name: {
      english: "Saint Georgis",
      amharic: "ቅዱስ ጊዮርጊስ",
    },
    description: {
      english:
        " Feast of the Great Martyr Saint George, the scattering of his bone",
      amharic: "ቅዱስ ጊዮርጊስ የአጥንቱ ፍልሰት መታሰቢያ",
    },
    recuringDate: 24,
    major: false,
    negs: 5,
  },
  james_the_apostle_18: {
    key: "james_the_apostle_18",
    name: {
      english: " James the apostle",
      amharic: " ሐዋርያው ያዕቆብ ወልደ ዘብዲዮስ",
    },
    description: {
      english: "Commemoration of James the Apostle.",
      amharic: "የሐዋርያው ያዕቆብ ወልደ ዘብዲዮስ መታሰቢያ።",
    },
    recuringDate: 18,
    major: false,
    negs: 11,
  },

  // 19. Gabriel the Archangel
  gabriel_archangel_rescue_of_the_three_youths: {
    key: "gabriel_archangel_rescue_of_the_three_youths",
    name: {
      english: "Gabriel the Archangel",
      amharic: "ቅዱስ ገብርኤል",
    },
    description: {
      english:
        "Commemoration of Archangel Gabriel is dedicated to the rescue of the three youths (Sidraq, Misaq, and Abdenago).",
      amharic: "ሊቀ መላእክት ገብርኤል ሦስቱን ወጣቶች (ሲድራቅ፣ ሚሳቅና አብደናጎን) ማዳን መታሰቢያ",
    },
    recuringDate: 19,
    major: true,
    negs: 4,
  },
  gabriel_archangel_rescue_of_rescue_of_quirqos_and_his_mother: {
    key: "gabriel_archangel_rescue_of_rescue_of_quirqos_and_his_mother",
    name: {
      english: "Gabriel the Archangel",
      amharic: "ቅዱስ ገብርኤል",
    },
    description: {
      english:
        "Commemoration of Archangel Gabriel is dedicated to the rescue of rescue of Quirqos and his mother, Saint Iyeluta (Julitta). .",
      amharic: "የእግዚአብሔር መልአክ ቅዱስ ገብርኤል ቂርቆስን እና እናቱን ቅድስት ኢየሉጣን ማዳን መታሰቢያ",
    },
    recuringDate: 19,
    major: false,
    negs: 11,
  },

  hnstata_betkerestyan: {
    key: "hnstata_betkerestyan",
    name: {
      english: "Hnstata Betkerestyan",
      amharic: "ሕንፀተ ቤተ ክርስቲያን",
    },
    description: {
      english:
        "Commemoration of the building of the church in the name of Our Holy Virgin Mary.",
      amharic:
        "ሄነሳተ ቤተ ክርስቲያን - ለቅድስት ድንግል ማርያም የተሰጠች የመጀመሪያዋ ቤተ ክርስቲያን በፊልጵስዩስ መመሥረት",
    },
    recuringDate: 20,
    major: true,
    negs: 10,
  },

  egzeet_na_maryam_departure: {
    key: "egzeet_na_maryam_departure",
    name: {
      english: "Egze'et-na Maryam",
      amharic: "ቅድስት ድንግል ማርያም",
    },
    description: {
      english: "The departure of Our Holy Mother.",
      amharic: "የቅድስት ድንግል ማርያም ዕርገት",
    },
    recuringDate: 21,
    major: false,
    negs: 5,
  },
  egzeet_na_maryam_debre_mitmak: {
    key: "egzeet_na_maryam_debre_mitmak",
    name: {
      english: "Egze'et-na Maryam",
      amharic: "ቅድስት ድንግል ማርያም",
    },
    description: {
      english:
        "The appearance of Our Holy Mother Virgin Mariam in the church of Debre Mitmak",
      amharic: "የቅድስት ድንግል ማርያም በደብረ ምጥማቅ ቤተ ክርስቲያን መገለጥ።",
    },
    recuringDate: 21,
    major: false,
    negs: 9,
  },
  egzeet_na_maryam_prayed_at_golgota: {
    key: "egzeet_na_maryam_prayed_at_golgota",
    name: {
      english: "Egze'et-na Maryam",
      amharic: "ቅድስት ድንግል ማርያም",
    },
    description: {
      english: "Sene Golgota - Our Holy Mother Virgin Mariam prayed at Golgota",
      amharic: "ሰኔ ጎልጎታ - ቅድስት ድንግል ማርያም በጎልጎታ ጸለየች",
    },
    recuringDate: 21,
    major: false,
    negs: 10,
  },

  // 22. Archangel Uriel

  archangel_uriel: {
    key: "archangel_uriel",
    name: {
      english: "Archangel Uriel",
      amharic: "ቅዱስ ኡራኤል",
    },
    description: {
      english: "Archangel Uriel received covenant and ordained as an Archangel",
      amharic: "ሊቀ መላእክት ዑራኤል ቃል ኪዳን ተቀብሎ ሊቀ መልአክ ሆኖ ተሾመ።",
    },
    recuringDate: 22,
    major: false,
    negs: 11,
  },
  saint_lukas: {
    key: "saint_lukas",
    name: {
      english: "Saint Lukas",
      amharic: "ቅዱስ ሉቃስ",
    },
    description: {
      english: "Saint Mark departed from this world",
      amharic: "ቅዱስ ማርቆስ ከዚህ ዓለም በሞት ተለየ",
    },
    recuringDate: 22,
    major: true,
    negs: 2,
  },
  saint_daqsyos: {
    key: "saint_daqsyos",
    name: {
      english: "Saint Daqsyos",
      amharic: "ቅዱስ ደቅስዮስ",
    },
    description: {
      english: "Saint_Daqsyos",
      amharic: "ቅዱስ ደቅስዮስ",
    },
    recuringDate: 22,
    major: true,
    negs: 4,
  },
  bisrate_gebriel: {
    key: "bisrate_gebriel",
    name: {
      english: "bisrate gebriel ",
      amharic: "ብስራተ ገብርኤል",
    },
    description: {
      english: "Commemoration of the Annunciation",
      amharic: "ብስራተ ገብርኤል",
    },
    recuringDate: 22,
    major: true,
    negs: 4,
  },

  saint_georgis_of_Lydda: {
    key: "saint_georgis_of_Lydda",
    name: {
      english: "Saint Georgis - George of Lydda",
      amharic: "ቅዱስ ጊዮርጊስ",
    },
    description: {
      english: " Saint Georgis - George of Lydda",
      amharic: "ቅዱስ ጊዮርጊስ ",
    },
    recuringDate: 23,
    major: false,
    negs: 8,
  },
  saint_georgis_the_battle_of_adwa: {
    key: "saint_georgis_the_battle_of_adwa",
    name: {
      english: "Saint Giorgis (George)-The Battle of Adwa",
      amharic: "ቅዱስ ጊዮርጊስ - የአድዋ ጦርነት",
    },
    description: {
      english: "Saint Giorgis (George)-The Battle of Adwa",
      amharic: "ቅዱስ ጊዮርጊስ - የአድዋ ጦርነት",
    },
    recuringDate: 23,
    major: true,
    negs: 6,
  },

  takla_haymanot: {
    // Information about the saint is defined ONCE
    name: {
      english: "Abuna Takla Haymanot",
      amharic: "አቡነ ተክለ ሐይማኖት",
    },
    recuringDate: 24,
    defaultDescription: {
        english: "Commemoration of Abuna Takla Haymanot.",
        amharic: "የአቡነ ተክለ ሐይማኖት መታሰቢያ።",
    },
    events: [
      {
        key: "takla_haymanot_diparted_from_this_world",
        description: {
          english: "Abuna Takla Haymanot departed from this world",
          amharic: "አቡነ ተክለ ሃይማኖት ከዚህ ዓለም በሞት ተለዩ",
        },
        major: true,
        negs: 12, // The major annual feast for his passing is in the 12th month
      },
      {
        key: "takla_haymanot_legs_broke",
        description: {
          english: "Having stood for 7 years, one of his legs broke",
          amharic: "ለሰባት ዓመታት ከቆሙ በኋላ አንደኛው እግራቸው ተሰበረ።",
        },
        major: true, // `major` is now tied to the specific event
        negs: 5,   // The major feast for this event is in the 5th month
      },
      {
        key: "takla_haymanot_birth_date",
        description: {
          english: "Abuna Takla Haymanot's birth date",
          amharic: "የአቡነ ተክለ ሃይማኖት የልደት ቀን",
        },
        major: false,
        negs: 4,   // The major feast for his birth is in the 4th month
      },
    ],
  },
  saint_kirstos_semera: {
    key: "saint_kirstos_semera",
    name: {
      english: "Saint Kirstos Semera",
      amharic: "ቅድስት ክርስረቶስ ሰምራ ",
    },
    description: {
      english: "Saint Kirstos Semera",
      amharic: "ቅድስት ክርስረቶስ ሰምራ ",
    },
    recuringDate: 24,
    major: true,
    negs: 12,
  },
  heavenly_priests: {
    key: "24_heavenly_priests",
    name: {
      english: "24 Heavenly Priests",
      amharic: "24ቱ ካህናተ ሰማይ",
    },
    description: {
      english: "24 Heavenly Priests",
      amharic: "24ቱ ካህናተ ሰማይ",
    },
    recuringDate: 24,
    major: true,
    negs: 3,
  },

  saint_marqorewos: {
    key: "saint_marqorewos",
    name: {
      english: "Saint Marqorewos (Merkorios)/ Abune Habibe",
      amharic: "ቅዱስ መርቆሬዎስ ፣አቡነ ሀቢብ (አባ ቡላ)",
    },
    description: {
      english: "Saint Joseph",
      amharic: "አረጋዊው ዮሴፍ ",
    },
    recuringDate: 27,
    major: true,
    negs: 3,
  },
  abune_habibe: {
    key: "abune_habibe",
    name: {
      english: "Abune Habibe",
      amharic: "አቡነ ሀቢብ (አባ ቡላ)",
    },
    description: {
      english: "Abune_Habibe",
      amharic: "አረጋዊው ዮሴፍ ",
    },
    recuringDate: 25,
    major: true,
    negs: 2,
  },
  saint_jude_son_of_alpheus: {
    key: "saint_jude_son_of_alpheus",
    name: {
      english: "Saint Jude, son of Alpheus, the Apostle",
      amharic: "ቅዱስ ይሁዳ ዘአልፍዮስ ሐዋርያው",
    },
    description: {
      english: "Saint Jude, son of Alpheus, the Apostle his martyrdom",
      amharic: "ቅዱስ ይሁዳ ዘአልፍዮስ ሐዋርያውሰማዕትነቱ",
    },
    recuringDate: 25,
    major: false,
    negs: 10,
  },

  saint_joseph: {
    key: "saint_joseph",
    name: {
      english: "Saint Joseph ",
      amharic: "አረጋዊው ዮሴፍ",
    },
    description: {
      english: "Saint Joseph",
      amharic: "አረጋዊው ዮሴፍ ",
    },
    recuringDate: 26,
    major: true,
    negs: 11,
  },
  abba_salama_frumentius: {
    key: "abba_salama_frumentius",
    name: {
      english: " Abba_Salama_Frumentius, the Enlightener of Ethiopia",
      amharic: "አባ ሰላማ ከሳቴ ብርሀን",
    },
    description: {
      english: "Abba_Salama_Frumentius, the Enlightener of Ethiopia",
      amharic: "አባ ሰላማ ከሳቴ ብርሀን ",
    },
    recuringDate: 26,
    major: true,
    negs: 11,
  },
  thomas_the_apostle: {
    key: "thomas_the_apostle",
    name: {
      english: "Thomas the apostle",
      amharic: " ቶማስ ዘህንደኬ",
    },
    description: {
      english: "Thomas the apostle",
      amharic: "ቶማስ ዘህንደኬ ",
    },
    recuringDate: 26,
    major: true,
    negs: 9,
  },
  abune_habte_mariam: {
    key: "abune_habte_mariam",
    name: {
      english: "Abune Habte Mariam",
      amharic: "አቡነ ሀብተ ማርያም",
    },
    description: {
      english: "Abune Habte Mariam",
      amharic: "አቡነ ሀብተ ማርያም",
    },
    recuringDate: 26,
    major: true,
    negs: 3,
  },
  aba_eyesus_moea: {
    key: "aba_eyesus_moea",
    name: {
      english: "Aba Eyesus Moe`a",
      amharic: "አባ ኢየሱስ ሞአ",
    },
    description: {
      english: "Saint Eyesus Moe`a",
      amharic: "አባ ኢየሱስ ሞአ ",
    },
    recuringDate: 26,
    major: true,
    negs: null,
  },

  medhane_alem: {
    key: "medhane_alem",
    name: {
      english: "Medhane Alem -The Saviour of the world/ Abune Mebea Zion",
      amharic: "መድሐኔአለም ",
    },
    description: {
      english: "Medhane Alem -The Saviour of the world",
      amharic: "የዓለም መድኃኒት",
    },
    recuringDate: 27,
    major: true,
    negs: 7,
  },
  abune_mebea_zion: {
    key: "abune_mebea_zion",
    name: {
      english: " Abune Mebea Zion",
      amharic: "አቡነ መባዓ ፅዮን",
    },
    description: {
      english: "Abune Mebea Zion",
      amharic: "አቡነ መባዓ ፅዮን",
    },
    recuringDate: 27,
    negs: 2,
  },

  ammanuel: {
    key: "ammanuel",
    name: {
      english: "ammanuel",
      amharic: "አማኑኤል",
    },
    description: {
      english: "ammanuel",
      amharic: "አማኑኤል",
    },
    recuringDate: 28,
    major: true,
    negs: [2, 5, 9],
  },

  baale_wold: {
    key: "baale_wold",
    name: {
      english: "Ba`ale Wold",
      amharic: "በዓለወልድ",
    },
    description: {
      english: "Ba`ale Wold (Feast of God The Son)",
      amharic: "ዮሐንስ መጥምቅ",
    },
    recuringDate: 29,
    major: true,
    negs: [4, 5],
  },
  saint_lalibela: {
    key: "saint_lalibela",
    name: {
      english: "Saint Lalibela",
      amharic: "ቅዱስ ላሊበላ",
    },
    description: {
      english: "Saint Lalibela",
      amharic: "ቅዱስ ላሊበላ",
    },
    recuringDate: 29,
    major: true,
    negs: 4,
  },
  saint_arsema_Beheading: {
    key: "saint_arsema_29",
    name: {
      english: "Saint Arsema",
      amharic: "አርሴማ",
    },
    description: {
      english: "Commemoration of The Martyrdom (Beheading) of Kidist Arsema",
      amharic: "የቅድስት አርሴማ ሰማዕትነት (ራስ መቁረጥ)",
    },
    recuringDate: 29,
    major: false,
    negs: 1,
  },

  john_baptist: {
    key: "john_baptist",
    name: {
      english: "John the baptist",
      amharic: "ዮሐንስ መጥምቅ ",
    },
    description: {
      english: "John the baptist",
      amharic: "ዮሐንስ መጥምቅ",
    },
    recuringDate: 30,
    major: true,
    negs: 10,
  },
  saint_markos: {
    key: "saint_markos",
    name: {
      english: "Saint_Markos",
      amharic: "ቅዱስ ማርቆስ",
    },
    description: {
      english: "Saint Markos /St. Mark the Evangelist/",
      amharic: "የቅዱስ ማርቆስ የልደት",
    },
    recuringDate: 30,
    major: true,
    negs: [2, 8],
  },
};


/***/ },

/***/ "./node_modules/kenat/src/render/printMonthCalendarGrid.js"
/*!*****************************************************************!*\
  !*** ./node_modules/kenat/src/render/printMonthCalendarGrid.js ***!
  \*****************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   printMonthCalendarGrid: () => (/* binding */ printMonthCalendarGrid)
/* harmony export */ });
/* harmony import */ var _constants_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../constants.js */ "./node_modules/kenat/src/constants.js");
/* harmony import */ var _geezConverter_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../geezConverter.js */ "./node_modules/kenat/src/geezConverter.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../utils.js */ "./node_modules/kenat/src/utils.js");
/* harmony import */ var _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../errors/errorHandler.js */ "./node_modules/kenat/src/errors/errorHandler.js");





function printMonthCalendarGrid(ethiopianYear, ethiopianMonth, calendarData, useGeez = false) {
    (0,_utils_js__WEBPACK_IMPORTED_MODULE_2__.validateNumericInputs)('printMonthCalendarGrid', { ethiopianYear, ethiopianMonth });
    if (ethiopianMonth < 1 || ethiopianMonth > 13) {
        throw new _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_3__.InvalidInputTypeError('printMonthCalendarGrid', 'ethiopianMonth', 'number between 1 and 13', ethiopianMonth);
    }
    if (!Array.isArray(calendarData) || calendarData.length === 0) {
        // This function would crash if calendarData is empty or not an array, so we check it.
        console.error("Calendar data is empty or invalid. Cannot print grid.");
        return;
    }

    const daysOfWeek = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
    console.log(`\n   ${_constants_js__WEBPACK_IMPORTED_MODULE_0__.monthNames.amharic[ethiopianMonth - 1]} ${useGeez ? (0,_geezConverter_js__WEBPACK_IMPORTED_MODULE_1__.toGeez)(ethiopianYear) : ethiopianYear}`);
    console.log(daysOfWeek.join('  '));

    const firstDayGregorian = calendarData[0].gregorian;
    const jsDate = new Date(firstDayGregorian.year, firstDayGregorian.month - 1, firstDayGregorian.day);
    const weekDay = (jsDate.getDay() + 6) % 7; // Monday is 0

    let row = Array(weekDay).fill('    ');

    for (const day of calendarData) {
        const ethDay = useGeez ? (0,_geezConverter_js__WEBPACK_IMPORTED_MODULE_1__.toGeez)(day.ethiopian.day).padStart(2, '፩') : String(day.ethiopian.day).padStart(2, ' ');
        const gregDay = String(day.gregorian.day).padStart(2, ' ');
        row.push(`${ethDay}/${gregDay}`);

        if (row.length === 7) {
            console.log(row.join(' '));
            row = [];
        }
    }

    if (row.length > 0) {
        console.log(row.join(' ').padEnd(27, ' ')); // Pad the last row
    }
}


/***/ },

/***/ "./node_modules/kenat/src/utils.js"
/*!*****************************************!*\
  !*** ./node_modules/kenat/src/utils.js ***!
  \*****************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   dayOfYear: () => (/* binding */ dayOfYear),
/* harmony export */   getEthiopianDaysInMonth: () => (/* binding */ getEthiopianDaysInMonth),
/* harmony export */   getEthiopianNewYearForGregorian: () => (/* binding */ getEthiopianNewYearForGregorian),
/* harmony export */   getGregorianDateOfEthiopianNewYear: () => (/* binding */ getGregorianDateOfEthiopianNewYear),
/* harmony export */   getWeekday: () => (/* binding */ getWeekday),
/* harmony export */   isEthiopianLeapYear: () => (/* binding */ isEthiopianLeapYear),
/* harmony export */   isGregorianLeapYear: () => (/* binding */ isGregorianLeapYear),
/* harmony export */   isValidEthiopianDate: () => (/* binding */ isValidEthiopianDate),
/* harmony export */   monthDayFromDayOfYear: () => (/* binding */ monthDayFromDayOfYear),
/* harmony export */   validateEthiopianDateObject: () => (/* binding */ validateEthiopianDateObject),
/* harmony export */   validateEthiopianTimeObject: () => (/* binding */ validateEthiopianTimeObject),
/* harmony export */   validateNumericInputs: () => (/* binding */ validateNumericInputs)
/* harmony export */ });
/* harmony import */ var _conversions_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./conversions.js */ "./node_modules/kenat/src/conversions.js");
/* harmony import */ var _constants_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./constants.js */ "./node_modules/kenat/src/constants.js");
/* harmony import */ var _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./errors/errorHandler.js */ "./node_modules/kenat/src/errors/errorHandler.js");




// --- Validation Helpers ---

/**
 * Validates that all provided date parts are numbers.
 * @param {string} funcName - The name of the function being validated.
 * @param {Object} dateParts - An object where keys are param names and values are the inputs.
 * @throws {InvalidInputTypeError} if any value is not a number.
 */
function validateNumericInputs(funcName, dateParts) {
    for (const [name, value] of Object.entries(dateParts)) {
        if (typeof value !== 'number' || isNaN(value)) {
            throw new _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_2__.InvalidInputTypeError(funcName, name, 'number', value);
        }
    }
}

/**
 * Validates that the input is a valid Ethiopian date object.
 * @param {Object} dateObj - The object to validate.
 * @param {string} funcName - The name of the function being validated.
 * @param {string} paramName - The name of the parameter being validated.
 * @throws {InvalidInputTypeError} if the object is invalid.
 */
function validateEthiopianDateObject(dateObj, funcName, paramName) {
    if (typeof dateObj !== 'object' || dateObj === null) {
        throw new _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_2__.InvalidInputTypeError(funcName, paramName, 'object', dateObj);
    }
    validateNumericInputs(funcName, {
        [`${paramName}.year`]: dateObj.year,
        [`${paramName}.month`]: dateObj.month,
        [`${paramName}.day`]: dateObj.day,
    });
}

/**
 * Validates that the input is a valid Ethiopian time object.
 * @param {Object} timeObj - The object to validate.
 * @param {string} funcName - The name of the function being validated.
 * @param {string} paramName - The name of the parameter being validated.
 * @throws {InvalidInputTypeError} if the object is invalid.
 */
function validateEthiopianTimeObject(timeObj, funcName, paramName) {
    if (typeof timeObj !== 'object' || timeObj === null) {
        throw new _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_2__.InvalidInputTypeError(funcName, paramName, 'object', timeObj);
    }
    if (typeof timeObj.period !== 'string' || (timeObj.period !== 'day' && timeObj.period !== 'night')) {
        throw new _errors_errorHandler_js__WEBPACK_IMPORTED_MODULE_2__.InvalidInputTypeError(funcName, `${paramName}.period`, "'day' or 'night'", timeObj.period);
    }
    validateNumericInputs(funcName, {
        [`${paramName}.hour`]: timeObj.hour,
        [`${paramName}.minute`]: timeObj.minute,
    });
}

/**
 * Calculates the day of the year for a given date.
 *
 * @param {number} year - The full year (e.g., 2024).
 * @param {number} month - The month (1-based, January is 1, December is 12).
 * @param {number} day - The day of the month.
 * @returns {number} The day of the year (1-based).
 */
function dayOfYear(year, month, day) {
    const monthLengths = [31, isGregorianLeapYear(year) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    let doy = 0;
    for (let i = 0; i < month - 1; i++) {
        doy += monthLengths[i];
    }
    doy += day;
    return doy;
}

/**
 * Convert a day of year to Gregorian month and day.
 */
function monthDayFromDayOfYear(year, dayOfYear) {
    const monthLengths = [31, isGregorianLeapYear(year) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    let month = 1;
    while (dayOfYear > monthLengths[month - 1]) {
        dayOfYear -= monthLengths[month - 1];
        month++;
    }
    return { month, day: dayOfYear };
}

/**
 * Checks if the given Gregorian year is a leap year.
 *
 * Gregorian leap years occur every 4 years, except centuries not divisible by 400.
 * For example: 2000 is a leap year, 1900 is not.
 *
 * @param {number} year - Gregorian calendar year (e.g., 2025)
 * @returns {boolean} - True if the year is a leap year, otherwise false.
 */
function isGregorianLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

/**
 * Checks if the given Ethiopian year is a leap year.
 *
 * Ethiopian leap years occur every 4 years, when the year modulo 4 equals 3.
 * This means years like 2011, 2015, 2019 (in Ethiopian calendar) are leap years.
 *
 * @param {number} year - Ethiopian calendar year (e.g., 2011)
 * @returns {boolean} - True if the year is a leap year, otherwise false.
 */
function isEthiopianLeapYear(year) {
    return year % 4 === 3;
}

/**
 * Returns the number of days in the given Ethiopian month and year.
 * @param {number} year - Ethiopian year
 * @param {number} month - Ethiopian month (1-13)
 * @returns {number} Number of days in the month
 */
function getEthiopianDaysInMonth(year, month) {
    if (month === 13) {
        return isEthiopianLeapYear(year) ? 6 : 5;
    }
    return 30;
}

/**
 * Returns the weekday (0-6) for a given Ethiopian date.
 * 
 * @param {Object} param0 - The Ethiopian date.
 * @param {number} param0.year - The Ethiopian year.
 * @param {number} param0.month - The Ethiopian month (1-13).
 * @param {number} param0.day - The Ethiopian day (1-30).
 * @returns {number} The day of the week (0 for Sunday, 6 for Saturday).
 */
function getWeekday({ year, month, day }) {
    const g = (0,_conversions_js__WEBPACK_IMPORTED_MODULE_0__.toGC)(year, month, day);
    return new Date(g.year, g.month - 1, g.day).getDay();
}

/**
 * Checks if a given Ethiopian date is valid.
 * @param {number} year - Ethiopian year
 * @param {number} month - Ethiopian month (1-13)
 * @param {number} day - Ethiopian day (1-30 or 1-5/6)
 * @returns {boolean} - True if the date is valid, otherwise false.
 */
function isValidEthiopianDate(year, month, day) {
    if (month < 1 || month > 13) {
        return false;
    }
    if (day < 1 || day > getEthiopianDaysInMonth(year, month)) {
        return false;
    }
    return true;
}

/**
 * Helper: Get Ethiopian New Year for a Gregorian year.
 * @param {number} gYear - The Gregorian year.
 * @returns {{gregorianYear: number, month: number, day: number}}
 * @throws {InvalidInputTypeError} If gYear is not a number.
 */
function getEthiopianNewYearForGregorian(gYear) {
    validateNumericInputs('getEthiopianNewYearForGregorian', { gYear });
    const prevGYear = gYear - 1;
    const newYearDay = isGregorianLeapYear(prevGYear) ? 12 : 11;
    return {
        gregorianYear: gYear,
        month: 9,
        day: newYearDay
    };
}

/**
 * Returns the Gregorian date of the Ethiopian New Year for the given Ethiopian year.
 *
 * @param {number} ethiopianYear - Ethiopian calendar year.
 * @returns {{gregorianYear: number, month: number, day: number}}
 * @throws {InvalidInputTypeError} If ethiopianYear is not a number.
 */
function getGregorianDateOfEthiopianNewYear(ethiopianYear) {
    validateNumericInputs('getGregorianDateOfEthiopianNewYear', { ethiopianYear });
    const gregorianYear = ethiopianYear + 7;
    const newYearDay = isGregorianLeapYear(gregorianYear + 1) ? 12 : 11;
    return { gregorianYear, month: 9, day: newYearDay };
}

/***/ }

}]);