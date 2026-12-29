"use strict";
(self["webpackChunk"] = self["webpackChunk"] || []).push([["detail_employee"],{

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

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./resources/src/views/app/pages/hrm/employees/employee_details.vue?vue&type=script&lang=js"
/*!******************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./resources/src/views/app/pages/hrm/employees/employee_details.vue?vue&type=script&lang=js ***!
  \******************************************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var vuex__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vuex */ "./node_modules/vuex/dist/vuex.esm.js");
/* harmony import */ var _components_common_EthiopianDatePicker_vue__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../components/common/EthiopianDatePicker.vue */ "./resources/src/components/common/EthiopianDatePicker.vue");
/* harmony import */ var nprogress__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! nprogress */ "./node_modules/nprogress/nprogress.js");
/* harmony import */ var nprogress__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(nprogress__WEBPACK_IMPORTED_MODULE_2__);
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }



/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  metaInfo: {
    title: "Details Employee"
  },
  components: {
    EthiopianDatePicker: _components_common_EthiopianDatePicker_vue__WEBPACK_IMPORTED_MODULE_1__["default"]
  },
  data: function data() {
    return {
      isLoading: true,
      SubmitProcessing: false,
      Submit_Processing_social: false,
      Submit_Processing_Experience: false,
      edit_mode_experience: false,
      totalRows_experiences: "",
      limit_experiences: "10",
      experience_page: 1,
      Submit_Processing_Bank: false,
      edit_mode_account: false,
      totalRows_accounts: "",
      limit_accounts: "10",
      account_page: 1,
      data: new FormData(),
      experiences: [],
      companies: [],
      departments: [],
      designations: [],
      office_shifts: [],
      roles: {},
      employee: {},
      experience: {
        title: "",
        company_name: "",
        employment_type: "",
        location: "",
        start_date: "",
        end_date: "",
        description: ""
      },
      account_bank: {
        bank_name: "",
        bank_branch: "",
        account_no: "",
        note: ""
      }
    };
  },
  computed: _objectSpread(_objectSpread({}, (0,vuex__WEBPACK_IMPORTED_MODULE_0__.mapGetters)(["currentUser"])), {}, {
    columns_experiences: function columns_experiences() {
      return [{
        label: this.$t("title"),
        field: "title",
        tdClass: "text-left",
        thClass: "text-left",
        sortable: false
      }, {
        label: this.$t("Company"),
        field: "company_name",
        tdClass: "text-left",
        thClass: "text-left",
        sortable: false
      }, {
        label: this.$t("start_date"),
        field: "start_date",
        tdClass: "text-left",
        thClass: "text-left",
        sortable: false
      }, {
        label: this.$t("Finish_Date"),
        field: "end_date",
        tdClass: "text-left",
        thClass: "text-left",
        sortable: false
      }, {
        label: this.$t("Action"),
        field: "actions",
        html: true,
        tdClass: "text-right",
        thClass: "text-right",
        sortable: false
      }];
    },
    columns_accounts: function columns_accounts() {
      return [{
        label: this.$t("Bank_Name"),
        field: "bank_name",
        tdClass: "text-left",
        thClass: "text-left",
        sortable: false
      }, {
        label: this.$t("Bank_Branch"),
        field: "bank_branch",
        tdClass: "text-left",
        thClass: "text-left",
        sortable: false
      }, {
        label: this.$t("Bank_Number"),
        field: "account_no",
        tdClass: "text-left",
        thClass: "text-left",
        sortable: false
      }, {
        label: this.$t("Action"),
        field: "actions",
        html: true,
        tdClass: "text-right",
        thClass: "text-right",
        sortable: false
      }];
    }
  }),
  methods: {
    //------------- Submit Validation Edit Employee
    Submit_Employee: function Submit_Employee() {
      var _this = this;
      this.$refs.Edit_Employee.validate().then(function (success) {
        if (!success) {
          _this.makeToast("danger", _this.$t("Please_fill_the_form_correctly"), _this.$t("Failed"));
        } else {
          _this.Edit_Employee();
        }
      });
    },
    //------ Toast
    makeToast: function makeToast(variant, msg, title) {
      this.$root.$bvToast.toast(msg, {
        title: title,
        variant: variant,
        solid: true
      });
    },
    //------ Validation State
    getValidationState: function getValidationState(_ref) {
      var dirty = _ref.dirty,
        validated = _ref.validated,
        _ref$valid = _ref.valid,
        valid = _ref$valid === void 0 ? null : _ref$valid;
      return dirty || validated ? valid : null;
    },
    formatDate: function formatDate(d) {
      var m1 = d.getMonth() + 1;
      var m2 = m1 < 10 ? "0" + m1 : m1;
      var d1 = d.getDate();
      var d2 = d1 < 10 ? "0" + d1 : d1;
      return [d.getFullYear(), m2, d2].join("-");
    },
    Selected_Company: function Selected_Company(value) {
      if (value === null) {
        this.employee.company_id = "";
        this.employee.department_id = "";
        this.employee.designation_id = "";
        this.employee.office_shift_id = "";
      }
      this.departments = [];
      this.designations = [];
      this.employee.department_id = "";
      this.employee.designation_id = "";
      this.employee.office_shift_id = "";
      this.Get_departments_by_company(value);
      this.Get_office_shift_by_company(value);
    },
    Selected_Department: function Selected_Department(value) {
      if (value === null) {
        this.employee.department_id = "";
        this.employee.designation_id = "";
      }
      this.designations = [];
      this.employee.designation_id = "";
      this.Get_designations_by_department(value);
    },
    Selected_Designation: function Selected_Designation(value) {
      if (value === null) {
        this.employee.designation_id = "";
      }
    },
    Selected_Gender: function Selected_Gender(value) {
      if (value === null) {
        this.employee.gender = "";
      }
    },
    Selected_Family_status: function Selected_Family_status(value) {
      if (value === null) {
        this.employee.marital_status = "";
      }
    },
    Selected_Employment_type_Employee: function Selected_Employment_type_Employee(value) {
      if (value === null) {
        this.employee.employment_type = "";
      }
    },
    Selected_Office_shift: function Selected_Office_shift(value) {
      if (value === null) {
        this.employee.office_shift_id = "";
      }
    },
    //---------------------- Get_departments_by_company ------------------------------\\
    Get_departments_by_company: function Get_departments_by_company(value) {
      var _this2 = this;
      axios.get("/core/get_departments_by_company?id=" + value).then(function (_ref2) {
        var data = _ref2.data;
        return _this2.departments = data;
      });
    },
    //---------------------- Get designations by department ------------------------------\\
    Get_designations_by_department: function Get_designations_by_department(value) {
      var _this3 = this;
      axios.get("/core/get_designations_by_department?id=" + value).then(function (_ref3) {
        var data = _ref3.data;
        return _this3.designations = data;
      });
    },
    //---------------------- Get_office_shift_by_company ------------------------------\\
    Get_office_shift_by_company: function Get_office_shift_by_company(value) {
      var _this4 = this;
      axios.get("/core/get_office_shift_by_company?id=" + value).then(function (_ref4) {
        var data = _ref4.data;
        return _this4.office_shifts = data;
      });
    },
    //------------------------------ Show Details -------------------------\\
    Get_Details: function Get_Details() {
      var _this5 = this;
      var id = this.$route.params.id;
      axios.get("employees/".concat(id)).then(function (response) {
        _this5.employee = response.data.employee;
        _this5.companies = response.data.companies;
        _this5.departments = response.data.departments;
        _this5.designations = response.data.designations;
        _this5.office_shifts = response.data.office_shifts;
        _this5.isLoading = false;
      })["catch"](function (response) {
        _this5.isLoading = false;
      });
    },
    //------------------------------ Create new Employee ------------------------------\\
    Edit_Employee: function Edit_Employee() {
      var _this6 = this;
      // Start the progress bar.
      nprogress__WEBPACK_IMPORTED_MODULE_2___default().start();
      nprogress__WEBPACK_IMPORTED_MODULE_2___default().set(0.1);
      var self = this;
      self.SubmitProcessing = true;

      // Send Data with axios
      axios.put("employees/" + this.employee.id, {
        firstname: self.employee.firstname,
        lastname: self.employee.lastname,
        country: self.employee.country,
        email: self.employee.email,
        gender: self.employee.gender,
        phone: self.employee.phone,
        birth_date: self.employee.birth_date,
        company_id: self.employee.company_id,
        department_id: self.employee.department_id,
        designation_id: self.employee.designation_id,
        office_shift_id: self.employee.office_shift_id,
        joining_date: self.employee.joining_date,
        leaving_date: self.employee.leaving_date,
        marital_status: self.employee.marital_status,
        employment_type: self.employee.employment_type,
        city: self.employee.city,
        province: self.employee.province,
        address: self.employee.address,
        zipcode: self.employee.zipcode,
        hourly_rate: self.employee.hourly_rate,
        basic_salary: self.employee.basic_salary,
        total_leave: self.employee.total_leave
      }).then(function (response) {
        // Complete the animation of theprogress bar.
        nprogress__WEBPACK_IMPORTED_MODULE_2___default().done();
        self.SubmitProcessing = false;
        _this6.$router.push({
          name: "employees_list"
        });
        _this6.makeToast("success", _this6.$t("Updated_in_successfully"), _this6.$t("Success"));
      })["catch"](function (error) {
        // Complete the animation of theprogress bar.
        nprogress__WEBPACK_IMPORTED_MODULE_2___default().done();
        _this6.makeToast("danger", _this6.$t("InvalidData"), _this6.$t("Failed"));
        self.SubmitProcessing = false;
      });
    },
    //------------------------ Update Social Profile ---------------------------\\
    Update_Employee_social: function Update_Employee_social() {
      var _this7 = this;
      var self = this;
      self.Submit_Processing_social = true;
      axios.put("/update_social_profile/" + self.employee.id, {
        facebook: self.employee.facebook,
        skype: self.employee.skype,
        whatsapp: self.employee.whatsapp,
        twitter: self.employee.twitter,
        linkedin: self.employee.linkedin
      }).then(function (response) {
        self.Submit_Processing_social = false;
        _this7.$router.push({
          name: "employees_list"
        });
        _this7.makeToast("success", _this7.$t("Updated_in_successfully"), _this7.$t("Success"));
      })["catch"](function (error) {
        self.Submit_Processing_social = false;
        // Complete the animation of theprogress bar.
        nprogress__WEBPACK_IMPORTED_MODULE_2___default().done();
        _this7.makeToast("danger", _this7.$t("InvalidData"), _this7.$t("Failed"));
      });
    },
    //--------------------------- Event Page Change -------------\\
    PageChange_experiences: function PageChange_experiences(_ref5) {
      var currentPage = _ref5.currentPage;
      if (this.experience_page !== currentPage) {
        this.Get_experiences(currentPage);
      }
    },
    //--------------------------- Limit Page experiences -------------\\
    onPerPageChange_experiences: function onPerPageChange_experiences(_ref6) {
      var currentPerPage = _ref6.currentPerPage;
      if (this.limit_experiences !== currentPerPage) {
        this.limit_experiences = currentPerPage;
        this.Get_experiences(1);
      }
    },
    //--------------------------- Get_experiences by employee -------------\\
    Get_experiences: function Get_experiences(page) {
      var _this8 = this;
      axios.get("get_experiences_by_employee?page=" + page + "&limit=" + this.limit_experiences + "&id=" + this.$route.params.id).then(function (response) {
        _this8.experiences = response.data.experiences;
        _this8.totalRows = response.data.totalRows;
      })["catch"](function (response) {});
    },
    //------------------------------ Show Modal (Create Experience) -------------------------------\\
    New_Experience: function New_Experience() {
      this.reset_Form_experience();
      this.edit_mode_experience = false;
      this.$bvModal.show("Experience_Modal");
    },
    //------------------------------ Show Modal (Edit Experience) -------------------------------\\
    Edit_Experience: function Edit_Experience(experience) {
      this.edit_mode_experience = true;
      this.reset_Form_experience();
      this.experience = experience;
      this.$bvModal.show("Experience_Modal");
    },
    Selected_Employment_type: function Selected_Employment_type(value) {
      if (value === null) {
        this.experience.employment_type = "";
      }
    },
    //----------------------------- Reset_Form_experience---------------------------\\
    reset_Form_experience: function reset_Form_experience() {
      this.experience = {
        id: "",
        title: "",
        company_name: "",
        employment_type: "",
        location: "",
        start_date: "",
        end_date: "",
        description: ""
      };
    },
    //------------- Submit Validation Create & Edit Experience
    Submit_Experience: function Submit_Experience() {
      var _this9 = this;
      this.$refs.Create_Experience.validate().then(function (success) {
        if (!success) {
          _this9.makeToast("danger", _this9.$t("Please_fill_the_form_correctly"), _this9.$t("Failed"));
        } else {
          if (!_this9.edit_mode_experience) {
            _this9.Create_Experience();
          } else {
            _this9.Update_Experience();
          }
        }
      });
    },
    //------------------------------- Create_Experience ------------------------\\
    Create_Experience: function Create_Experience() {
      var _this0 = this;
      var self = this;
      self.Submit_Processing_Experience = true;
      axios.post("work_experience", {
        title: self.experience.title,
        company_name: self.experience.company_name,
        employee_id: self.employee.id,
        location: self.experience.location,
        employment_type: self.experience.employment_type,
        start_date: self.experience.start_date,
        end_date: self.experience.end_date,
        description: self.experience.description
      }).then(function (response) {
        _this0.Submit_Processing_Experience = false;
        Fire.$emit("Event_experience");
        _this0.makeToast("success", _this0.$t("Created_in_successfully"), _this0.$t("Success"));
      })["catch"](function (error) {
        _this0.Submit_Processing_Experience = false;
        _this0.makeToast("danger", _this0.$t("InvalidData"), _this0.$t("Failed"));
      });
    },
    //------------------------------- Update_Experience ------------------------\\
    Update_Experience: function Update_Experience() {
      var _this1 = this;
      var self = this;
      self.Submit_Processing_Experience = true;
      axios.put("/work_experience/" + self.experience.id, {
        title: self.experience.title,
        company_name: self.experience.company_name,
        employee_id: self.employee.id,
        location: self.experience.location,
        employment_type: self.experience.employment_type,
        start_date: self.experience.start_date,
        end_date: self.experience.end_date,
        description: self.experience.description
      }).then(function (response) {
        _this1.Submit_Processing_Experience = false;
        Fire.$emit("Event_experience");
        _this1.makeToast("success", _this1.$t("Updated_in_successfully"), _this1.$t("Success"));
      })["catch"](function (error) {
        _this1.Submit_Processing_Experience = false;
        _this1.makeToast("danger", _this1.$t("InvalidData"), _this1.$t("Failed"));
      });
    },
    //------------------------------- Remove_Experience ------------------------\\
    Remove_Experience: function Remove_Experience(id) {
      var _this10 = this;
      this.$swal({
        title: this.$t("Delete.Title"),
        text: this.$t("Delete.Text"),
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        cancelButtonText: this.$t("Delete.cancelButtonText"),
        confirmButtonText: this.$t("Delete.confirmButtonText")
      }).then(function (result) {
        if (result.value) {
          axios["delete"]("work_experience/" + id).then(function () {
            _this10.$swal(_this10.$t("Delete.Deleted"), _this10.$t("Deleted_in_successfully"), "success");
            Fire.$emit("Delete_experience");
          })["catch"](function () {
            _this10.$swal(_this10.$t("Delete.Failed"), _this10.$t("Delete.Therewassomethingwronge"), "warning");
          });
        }
      });
    },
    //--------------------------------------------- Bank Account -----------------------------------------------------------\\
    //--------------------------- Get_accounts by employee -------------\\
    Get_accounts: function Get_accounts(page) {
      var _this11 = this;
      axios.get("get_accounts_by_employee?page=" + page + "&limit=" + this.limit_accounts + "&id=" + this.$route.params.id).then(function (response) {
        _this11.accounts_bank = response.data.accounts_bank;
        _this11.totalRows_accounts = response.data.totalRows;
      })["catch"](function (response) {});
    },
    //--------------------------- Event Page Change -------------\\
    PageChange_accounts: function PageChange_accounts(_ref7) {
      var currentPage = _ref7.currentPage;
      if (this.account_page !== currentPage) {
        this.Get_accounts(currentPage);
      }
    },
    //--------------------------- Limit Page accounts -------------\\
    onPerPageChange_accounts: function onPerPageChange_accounts(_ref8) {
      var currentPerPage = _ref8.currentPerPage;
      if (this.limit_accounts !== currentPerPage) {
        this.limit_accounts = currentPerPage;
        this.Get_accounts(1);
      }
    },
    //------------- Submit Validation Create & Edit Account
    Submit_Account: function Submit_Account() {
      var _this12 = this;
      this.$refs.Create_Account.validate().then(function (success) {
        if (!success) {
          _this12.makeToast("danger", _this12.$t("Please_fill_the_form_correctly"), _this12.$t("Failed"));
        } else {
          if (!_this12.edit_mode_account) {
            _this12.Create_Account();
          } else {
            _this12.Update_Account();
          }
        }
      });
    },
    //------------------------------ Show Modal (Create Bank Account) -------------------------------\\
    New_Account: function New_Account() {
      this.reset_Form_bank_account();
      this.edit_mode_account = false;
      this.$bvModal.show("Account_Modal");
    },
    //------------------------------ Show Modal (Edit Bank Account) -------------------------------\\
    Edit_Account: function Edit_Account(account_bank) {
      this.edit_mode_account = true;
      this.reset_Form_bank_account();
      this.account_bank = account_bank;
      this.$bvModal.show("Account_Modal");
    },
    //----------------------------- Reset_Form_Bank Account---------------------------\\
    reset_Form_bank_account: function reset_Form_bank_account() {
      this.account_bank = {
        id: "",
        bank_name: "",
        bank_branch: "",
        account_no: "",
        note: ""
      };
    },
    //------------------------------- Create Bank Account ------------------------\\
    Create_Account: function Create_Account() {
      var _this13 = this;
      var self = this;
      self.Submit_Processing_Bank = true;
      axios.post("/employee_account", {
        employee_id: self.employee.id,
        bank_name: self.account_bank.bank_name,
        bank_branch: self.account_bank.bank_branch,
        account_no: self.account_bank.account_no,
        note: self.account_bank.note
      }).then(function (response) {
        _this13.Submit_Processing_Bank = false;
        Fire.$emit("Event_account");
        _this13.makeToast("success", _this13.$t("Created_in_successfully"), _this13.$t("Success"));
      })["catch"](function (error) {
        _this13.Submit_Processing_Bank = false;
        _this13.makeToast("danger", _this13.$t("InvalidData"), _this13.$t("Failed"));
      });
    },
    //------------------------------- Update Bank Account ------------------------\\
    Update_Account: function Update_Account() {
      var _this14 = this;
      var self = this;
      self.Submit_Processing_Bank = true;
      axios.put("/employee_account/" + self.account_bank.id, {
        employee_id: self.employee.id,
        bank_name: self.account_bank.bank_name,
        bank_branch: self.account_bank.bank_branch,
        account_no: self.account_bank.account_no,
        note: self.account_bank.note
      }).then(function (response) {
        _this14.Submit_Processing_Bank = false;
        Fire.$emit("Event_account");
        _this14.makeToast("success", _this14.$t("Updated_in_successfully"), _this14.$t("Success"));
      })["catch"](function (error) {
        _this14.Submit_Processing_Bank = false;
        _this14.makeToast("danger", _this14.$t("InvalidData"), _this14.$t("Failed"));
      });
    },
    //------------------------------- Remove_Account ------------------------\\
    Remove_Account: function Remove_Account(id) {
      var _this15 = this;
      this.$swal({
        title: this.$t("Delete.Title"),
        text: this.$t("Delete.Text"),
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        cancelButtonText: this.$t("Delete.cancelButtonText"),
        confirmButtonText: this.$t("Delete.confirmButtonText")
      }).then(function (result) {
        if (result.value) {
          axios["delete"]("employee_account/" + id).then(function () {
            _this15.$swal(_this15.$t("Delete.Deleted"), _this15.$t("Deleted_in_successfully"), "success");
            Fire.$emit("Delete_account");
          })["catch"](function () {
            _this15.$swal(_this15.$t("Delete.Failed"), _this15.$t("Delete.Therewassomethingwronge"), "warning");
          });
        }
      });
    }
  },
  //end Methods

  //----------------------------- Created function------------------- \\

  created: function created() {
    var _this16 = this;
    this.Get_Details();
    this.Get_experiences(1);
    this.Get_accounts(1);
    Fire.$on("Event_experience", function () {
      setTimeout(function () {
        _this16.Get_experiences(1);
        _this16.$bvModal.hide("Experience_Modal");
      }, 500);
    });
    Fire.$on("Delete_experience", function () {
      setTimeout(function () {
        _this16.Get_experiences(1);
      }, 500);
    });
    Fire.$on("Event_account", function () {
      setTimeout(function () {
        _this16.Get_accounts(1);
        _this16.$bvModal.hide("Account_Modal");
      }, 500);
    });
    Fire.$on("Delete_account", function () {
      setTimeout(function () {
        _this16.Get_accounts(1);
      }, 500);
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

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./resources/src/views/app/pages/hrm/employees/employee_details.vue?vue&type=template&id=3034d6f8"
/*!*****************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./resources/src/views/app/pages/hrm/employees/employee_details.vue?vue&type=template&id=3034d6f8 ***!
  \*****************************************************************************************************************************************************************************************************************************************************************************************************************/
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
      page: _vm.$t("Employee_Details"),
      folder: _vm.$t("Employee")
    }
  }), _vm._v(" "), _vm.isLoading ? _c("div", {
    staticClass: "loading_page spinner spinner-primary mr-3"
  }) : _vm._e(), _vm._v(" "), !_vm.isLoading ? _c("b-row", [_c("b-col", {
    attrs: {
      md: "12"
    }
  }, [_c("b-card", {
    staticClass: "card mb-30",
    attrs: {
      "header-bg-variant": "transparent "
    }
  }, [_c("b-tabs", {
    attrs: {
      "active-nav-item-class": "nav nav-tabs",
      "content-class": "mt-3"
    }
  }, [_c("b-tab", {
    attrs: {
      title: _vm.$t("Basic_Information")
    }
  }, [!_vm.isLoading ? _c("validation-observer", {
    ref: "Edit_Employee"
  }, [_c("b-form", {
    attrs: {
      enctype: "multipart/form-data"
    },
    on: {
      submit: function submit($event) {
        $event.preventDefault();
        return _vm.Submit_Employee.apply(null, arguments);
      }
    }
  }, [_c("b-row", [_c("b-col", {
    attrs: {
      md: "12"
    }
  }, [_c("b-card", [_c("b-row", [_c("b-col", {
    staticClass: "mb-2",
    attrs: {
      md: "4"
    }
  }, [_c("validation-provider", {
    attrs: {
      name: "FirstName",
      rules: {
        required: true
      }
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function fn(validationContext) {
        return [_c("b-form-group", {
          attrs: {
            label: _vm.$t("FirstName") + " " + "*"
          }
        }, [_c("b-form-input", {
          attrs: {
            state: _vm.getValidationState(validationContext),
            "aria-describedby": "FirstName-feedback",
            label: "FirstName",
            placeholder: _vm.$t("Enter_FirstName")
          },
          model: {
            value: _vm.employee.firstname,
            callback: function callback($$v) {
              _vm.$set(_vm.employee, "firstname", $$v);
            },
            expression: "employee.firstname"
          }
        }), _vm._v(" "), _c("b-form-invalid-feedback", {
          attrs: {
            id: "FirstName-feedback"
          }
        }, [_vm._v(_vm._s(validationContext.errors[0]))])], 1)];
      }
    }], null, false, 2487646133)
  })], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mb-2",
    attrs: {
      md: "4"
    }
  }, [_c("validation-provider", {
    attrs: {
      name: "LastName",
      rules: {
        required: true
      }
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function fn(validationContext) {
        return [_c("b-form-group", {
          attrs: {
            label: _vm.$t("LastName") + " " + "*"
          }
        }, [_c("b-form-input", {
          attrs: {
            state: _vm.getValidationState(validationContext),
            "aria-describedby": "LastName-feedback",
            label: "LastName",
            placeholder: _vm.$t("Enter_LastName")
          },
          model: {
            value: _vm.employee.lastname,
            callback: function callback($$v) {
              _vm.$set(_vm.employee, "lastname", $$v);
            },
            expression: "employee.lastname"
          }
        }), _vm._v(" "), _c("b-form-invalid-feedback", {
          attrs: {
            id: "LastName-feedback"
          }
        }, [_vm._v(_vm._s(validationContext.errors[0]))])], 1)];
      }
    }], null, false, 888939797)
  })], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mb-2",
    attrs: {
      md: "4"
    }
  }, [_c("validation-provider", {
    attrs: {
      name: "Gender",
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
            label: _vm.$t("Gender") + " " + "*"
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
            placeholder: _vm.$t("Choose_Gender"),
            options: [{
              label: "Male",
              value: "male"
            }, {
              label: "Female",
              value: "female"
            }]
          },
          model: {
            value: _vm.employee.gender,
            callback: function callback($$v) {
              _vm.$set(_vm.employee, "gender", $$v);
            },
            expression: "employee.gender"
          }
        }), _vm._v(" "), _c("b-form-invalid-feedback", [_vm._v(_vm._s(errors[0]))])], 1);
      }
    }], null, false, 1702139130)
  })], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mb-2",
    attrs: {
      md: "4"
    }
  }, [_c("b-form-group", {
    attrs: {
      label: _vm.$t("Family_status")
    }
  }, [_c("v-select", {
    attrs: {
      reduce: function reduce(label) {
        return label.value;
      },
      placeholder: _vm.$t("Choose_Family_status"),
      options: [{
        label: "Married",
        value: "married"
      }, {
        label: "Single",
        value: "single"
      }, {
        label: "Divorced",
        value: "divorced"
      }]
    },
    on: {
      input: _vm.Selected_Family_status
    },
    model: {
      value: _vm.employee.marital_status,
      callback: function callback($$v) {
        _vm.$set(_vm.employee, "marital_status", $$v);
      },
      expression: "employee.marital_status"
    }
  })], 1)], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mb-2",
    attrs: {
      md: "4"
    }
  }, [_c("b-form-group", {
    attrs: {
      label: _vm.$t("Employment_type")
    }
  }, [_c("v-select", {
    attrs: {
      reduce: function reduce(label) {
        return label.value;
      },
      placeholder: _vm.$t("Select_Employment_type"),
      options: [{
        label: "Full-time",
        value: "full_time"
      }, {
        label: "Part-time",
        value: "part_time"
      }, {
        label: "Self-employed",
        value: "self_employed"
      }, {
        label: "Freelance",
        value: "freelance"
      }, {
        label: "Contract",
        value: "contract"
      }, {
        label: "Internship",
        value: "internship"
      }, {
        label: "Apprenticeship",
        value: "apprenticeship"
      }, {
        label: "Seasonal",
        value: "seasonal"
      }]
    },
    on: {
      input: _vm.Selected_Employment_type_Employee
    },
    model: {
      value: _vm.employee.employment_type,
      callback: function callback($$v) {
        _vm.$set(_vm.employee, "employment_type", $$v);
      },
      expression: "employee.employment_type"
    }
  })], 1)], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mb-2",
    attrs: {
      md: "4"
    }
  }, [_c("b-form-group", {
    attrs: {
      label: _vm.$t("Birth_date")
    }
  }, [_c("EthiopianDatePicker", {
    attrs: {
      id: "birth_date",
      placeholder: _vm.$t("Enter_Birth_date")
    },
    model: {
      value: _vm.employee.birth_date,
      callback: function callback($$v) {
        _vm.$set(_vm.employee, "birth_date", $$v);
      },
      expression: "employee.birth_date"
    }
  })], 1)], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mb-2",
    attrs: {
      md: "4"
    }
  }, [_c("b-form-group", {
    attrs: {
      label: _vm.$t("Email_Address")
    }
  }, [_c("b-form-input", {
    attrs: {
      label: "Email_Address",
      placeholder: _vm.$t("Enter_email_address")
    },
    model: {
      value: _vm.employee.email,
      callback: function callback($$v) {
        _vm.$set(_vm.employee, "email", $$v);
      },
      expression: "employee.email"
    }
  })], 1)], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mb-2",
    attrs: {
      md: "4"
    }
  }, [_c("b-form-group", {
    attrs: {
      label: _vm.$t("Country")
    }
  }, [_c("b-form-input", {
    attrs: {
      label: "country",
      placeholder: _vm.$t("Enter_Country")
    },
    model: {
      value: _vm.employee.country,
      callback: function callback($$v) {
        _vm.$set(_vm.employee, "country", $$v);
      },
      expression: "employee.country"
    }
  })], 1)], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mb-2",
    attrs: {
      md: "4"
    }
  }, [_c("b-form-group", {
    attrs: {
      label: _vm.$t("City")
    }
  }, [_c("b-form-input", {
    attrs: {
      label: "City",
      placeholder: _vm.$t("Enter_City")
    },
    model: {
      value: _vm.employee.city,
      callback: function callback($$v) {
        _vm.$set(_vm.employee, "city", $$v);
      },
      expression: "employee.city"
    }
  })], 1)], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mb-2",
    attrs: {
      md: "4"
    }
  }, [_c("b-form-group", {
    attrs: {
      label: _vm.$t("Province")
    }
  }, [_c("b-form-input", {
    attrs: {
      label: "Province",
      placeholder: _vm.$t("Enter_Province")
    },
    model: {
      value: _vm.employee.province,
      callback: function callback($$v) {
        _vm.$set(_vm.employee, "province", $$v);
      },
      expression: "employee.province"
    }
  })], 1)], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mb-2",
    attrs: {
      md: "4"
    }
  }, [_c("b-form-group", {
    attrs: {
      label: _vm.$t("Adress")
    }
  }, [_c("b-form-input", {
    attrs: {
      label: "Address",
      placeholder: _vm.$t("Enter_Address")
    },
    model: {
      value: _vm.employee.address,
      callback: function callback($$v) {
        _vm.$set(_vm.employee, "address", $$v);
      },
      expression: "employee.address"
    }
  })], 1)], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mb-2",
    attrs: {
      md: "4"
    }
  }, [_c("b-form-group", {
    attrs: {
      label: _vm.$t("Zip_code")
    }
  }, [_c("b-form-input", {
    attrs: {
      label: "zipcode",
      placeholder: _vm.$t("Enter_Zip_code")
    },
    model: {
      value: _vm.employee.zipcode,
      callback: function callback($$v) {
        _vm.$set(_vm.employee, "zipcode", $$v);
      },
      expression: "employee.zipcode"
    }
  })], 1)], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mb-2",
    attrs: {
      md: "4"
    }
  }, [_c("b-form-group", {
    attrs: {
      label: _vm.$t("Phone")
    }
  }, [_c("b-form-input", {
    attrs: {
      label: "phone",
      placeholder: _vm.$t("Enter_Phone_Number")
    },
    model: {
      value: _vm.employee.phone,
      callback: function callback($$v) {
        _vm.$set(_vm.employee, "phone", $$v);
      },
      expression: "employee.phone"
    }
  })], 1)], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mb-2",
    attrs: {
      md: "4"
    }
  }, [_c("b-form-group", {
    attrs: {
      label: _vm.$t("joining_date")
    }
  }, [_c("EthiopianDatePicker", {
    attrs: {
      id: "joining_date",
      placeholder: _vm.$t("Enter_joining_date")
    },
    model: {
      value: _vm.employee.joining_date,
      callback: function callback($$v) {
        _vm.$set(_vm.employee, "joining_date", $$v);
      },
      expression: "employee.joining_date"
    }
  })], 1)], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mb-2",
    attrs: {
      md: "4"
    }
  }, [_c("b-form-group", {
    attrs: {
      label: _vm.$t("Leaving_Date")
    }
  }, [_c("EthiopianDatePicker", {
    attrs: {
      id: "leaving_date",
      placeholder: _vm.$t("Enter_Leaving_Date")
    },
    model: {
      value: _vm.employee.leaving_date,
      callback: function callback($$v) {
        _vm.$set(_vm.employee, "leaving_date", $$v);
      },
      expression: "employee.leaving_date"
    }
  })], 1)], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mb-2",
    attrs: {
      md: "4"
    }
  }, [_c("validation-provider", {
    attrs: {
      name: "total_leave",
      rules: {
        required: true
      }
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function fn(validationContext) {
        return [_c("b-form-group", {
          attrs: {
            label: _vm.$t("Annual_Leave") + " " + "*"
          }
        }, [_c("b-form-input", {
          attrs: {
            state: _vm.getValidationState(validationContext),
            "aria-describedby": "total_leave-feedback",
            label: "total_leave",
            placeholder: _vm.$t("Enter_Annual_Leave")
          },
          model: {
            value: _vm.employee.total_leave,
            callback: function callback($$v) {
              _vm.$set(_vm.employee, "total_leave", $$v);
            },
            expression: "employee.total_leave"
          }
        }), _vm._v(" "), _c("b-form-invalid-feedback", {
          attrs: {
            id: "total_leave-feedback"
          }
        }, [_vm._v(_vm._s(validationContext.errors[0]))])], 1)];
      }
    }], null, false, 1661855829)
  })], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mb-2",
    attrs: {
      md: "4"
    }
  }, [_c("b-form-group", {
    attrs: {
      label: _vm.$t("Remaining_leave")
    }
  }, [_c("b-form-input", {
    attrs: {
      disabled: "disabled",
      label: "remaining_leave"
    },
    model: {
      value: _vm.employee.remaining_leave,
      callback: function callback($$v) {
        _vm.$set(_vm.employee, "remaining_leave", $$v);
      },
      expression: "employee.remaining_leave"
    }
  })], 1)], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mb-2",
    attrs: {
      md: "4"
    }
  }, [_c("validation-provider", {
    attrs: {
      name: "Company",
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
            label: _vm.$t("Company") + " " + "*"
          }
        }, [_c("v-select", {
          staticClass: "required",
          "class": {
            "is-invalid": !!errors.length
          },
          attrs: {
            state: errors[0] ? false : valid ? true : null,
            required: "",
            placeholder: _vm.$t("Choose_Company"),
            reduce: function reduce(label) {
              return label.value;
            },
            options: _vm.companies.map(function (companies) {
              return {
                label: companies.name,
                value: companies.id
              };
            })
          },
          on: {
            input: _vm.Selected_Company
          },
          model: {
            value: _vm.employee.company_id,
            callback: function callback($$v) {
              _vm.$set(_vm.employee, "company_id", $$v);
            },
            expression: "employee.company_id"
          }
        }), _vm._v(" "), _c("b-form-invalid-feedback", [_vm._v(_vm._s(errors[0]))])], 1);
      }
    }], null, false, 2570543670)
  })], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mb-2",
    attrs: {
      md: "4"
    }
  }, [_c("validation-provider", {
    attrs: {
      name: "Department",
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
            label: _vm.$t("Department") + " " + "*"
          }
        }, [_c("v-select", {
          staticClass: "required",
          "class": {
            "is-invalid": !!errors.length
          },
          attrs: {
            state: errors[0] ? false : valid ? true : null,
            required: "",
            placeholder: _vm.$t("Department"),
            reduce: function reduce(label) {
              return label.value;
            },
            options: _vm.departments.map(function (departments) {
              return {
                label: departments.department,
                value: departments.id
              };
            })
          },
          on: {
            input: _vm.Selected_Department
          },
          model: {
            value: _vm.employee.department_id,
            callback: function callback($$v) {
              _vm.$set(_vm.employee, "department_id", $$v);
            },
            expression: "employee.department_id"
          }
        }), _vm._v(" "), _c("b-form-invalid-feedback", [_vm._v(_vm._s(errors[0]))])], 1);
      }
    }], null, false, 3606845751)
  })], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mb-2",
    attrs: {
      md: "4"
    }
  }, [_c("validation-provider", {
    attrs: {
      name: "Designation",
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
            label: _vm.$t("Designation") + " " + "*"
          }
        }, [_c("v-select", {
          staticClass: "required",
          "class": {
            "is-invalid": !!errors.length
          },
          attrs: {
            state: errors[0] ? false : valid ? true : null,
            required: "",
            placeholder: _vm.$t("Choose_Designation"),
            reduce: function reduce(label) {
              return label.value;
            },
            options: _vm.designations.map(function (designations) {
              return {
                label: designations.designation,
                value: designations.id
              };
            })
          },
          on: {
            input: _vm.Selected_Designation
          },
          model: {
            value: _vm.employee.designation_id,
            callback: function callback($$v) {
              _vm.$set(_vm.employee, "designation_id", $$v);
            },
            expression: "employee.designation_id"
          }
        }), _vm._v(" "), _c("b-form-invalid-feedback", [_vm._v(_vm._s(errors[0]))])], 1);
      }
    }], null, false, 1530238)
  })], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mb-2",
    attrs: {
      md: "4"
    }
  }, [_c("validation-provider", {
    attrs: {
      name: "Office_Shift",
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
            label: _vm.$t("Office_Shift") + " " + "*"
          }
        }, [_c("v-select", {
          staticClass: "required",
          "class": {
            "is-invalid": !!errors.length
          },
          attrs: {
            state: errors[0] ? false : valid ? true : null,
            required: "",
            placeholder: _vm.$t("Choose_Office_Shift"),
            reduce: function reduce(label) {
              return label.value;
            },
            options: _vm.office_shifts.map(function (office_shifts) {
              return {
                label: office_shifts.name,
                value: office_shifts.id
              };
            })
          },
          on: {
            input: _vm.Selected_Office_shift
          },
          model: {
            value: _vm.employee.office_shift_id,
            callback: function callback($$v) {
              _vm.$set(_vm.employee, "office_shift_id", $$v);
            },
            expression: "employee.office_shift_id"
          }
        }), _vm._v(" "), _c("b-form-invalid-feedback", [_vm._v(_vm._s(errors[0]))])], 1);
      }
    }], null, false, 675754294)
  })], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mb-2",
    attrs: {
      md: "4"
    }
  }, [_c("b-form-group", {
    attrs: {
      label: _vm.$t("Hourly_rate")
    }
  }, [_c("b-form-input", {
    attrs: {
      label: "Hourly_rate",
      placeholder: _vm.$t("Enter_Hourly_rate")
    },
    model: {
      value: _vm.employee.hourly_rate,
      callback: function callback($$v) {
        _vm.$set(_vm.employee, "hourly_rate", $$v);
      },
      expression: "employee.hourly_rate"
    }
  })], 1)], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mb-2",
    attrs: {
      md: "4"
    }
  }, [_c("b-form-group", {
    attrs: {
      label: _vm.$t("Basic_salary")
    }
  }, [_c("b-form-input", {
    attrs: {
      label: "Basic_salary",
      placeholder: _vm.$t("Enter_Basic_salary")
    },
    model: {
      value: _vm.employee.basic_salary,
      callback: function callback($$v) {
        _vm.$set(_vm.employee, "basic_salary", $$v);
      },
      expression: "employee.basic_salary"
    }
  })], 1)], 1)], 1)], 1)], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mt-3",
    attrs: {
      md: "12"
    }
  }, [_c("b-button", {
    attrs: {
      variant: "primary",
      type: "submit",
      disabled: _vm.SubmitProcessing
    }
  }, [_vm._v(_vm._s(_vm.$t("submit")))]), _vm._v(" "), _vm.SubmitProcessing ? _vm._m(0) : _vm._e()], 1)], 1)], 1)], 1) : _vm._e()], 1), _vm._v(" "), _c("b-tab", {
    attrs: {
      title: _vm.$t("Social_Media")
    }
  }, [_c("b-form", {
    on: {
      submit: function submit($event) {
        $event.preventDefault();
        return _vm.Update_Employee_social.apply(null, arguments);
      }
    }
  }, [_c("b-row", [_c("b-col", {
    attrs: {
      md: "12"
    }
  }, [_c("b-card", [_c("b-row", [_c("b-col", {
    staticClass: "mb-2",
    attrs: {
      md: "4"
    }
  }, [_c("b-form-group", {
    attrs: {
      label: _vm.$t("Skype")
    }
  }, [_c("b-form-input", {
    attrs: {
      label: "Skype",
      placeholder: _vm.$t("Enter_Skype")
    },
    model: {
      value: _vm.employee.skype,
      callback: function callback($$v) {
        _vm.$set(_vm.employee, "skype", $$v);
      },
      expression: "employee.skype"
    }
  })], 1)], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mb-2",
    attrs: {
      md: "4"
    }
  }, [_c("b-form-group", {
    attrs: {
      label: _vm.$t("Facebook")
    }
  }, [_c("b-form-input", {
    attrs: {
      label: "Facebook",
      placeholder: _vm.$t("Enter_Facebook")
    },
    model: {
      value: _vm.employee.facebook,
      callback: function callback($$v) {
        _vm.$set(_vm.employee, "facebook", $$v);
      },
      expression: "employee.facebook"
    }
  })], 1)], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mb-2",
    attrs: {
      md: "4"
    }
  }, [_c("b-form-group", {
    attrs: {
      label: _vm.$t("WhatsApp")
    }
  }, [_c("b-form-input", {
    attrs: {
      label: "WhatsApp",
      placeholder: _vm.$t("Enter_WhatsApp")
    },
    model: {
      value: _vm.employee.whatsapp,
      callback: function callback($$v) {
        _vm.$set(_vm.employee, "whatsapp", $$v);
      },
      expression: "employee.whatsapp"
    }
  })], 1)], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mb-2",
    attrs: {
      md: "4"
    }
  }, [_c("b-form-group", {
    attrs: {
      label: _vm.$t("LinkedIn")
    }
  }, [_c("b-form-input", {
    attrs: {
      label: "LinkedIn",
      placeholder: _vm.$t("Enter_LinkedIn")
    },
    model: {
      value: _vm.employee.linkedin,
      callback: function callback($$v) {
        _vm.$set(_vm.employee, "linkedin", $$v);
      },
      expression: "employee.linkedin"
    }
  })], 1)], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mb-2",
    attrs: {
      md: "4"
    }
  }, [_c("b-form-group", {
    attrs: {
      label: _vm.$t("Twitter")
    }
  }, [_c("b-form-input", {
    attrs: {
      label: "Twitter",
      placeholder: _vm.$t("Enter_Twitter")
    },
    model: {
      value: _vm.employee.twitter,
      callback: function callback($$v) {
        _vm.$set(_vm.employee, "twitter", $$v);
      },
      expression: "employee.twitter"
    }
  })], 1)], 1)], 1)], 1)], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mt-3",
    attrs: {
      md: "12"
    }
  }, [_c("b-button", {
    attrs: {
      variant: "primary",
      type: "submit",
      disabled: _vm.Submit_Processing_social
    }
  }, [_vm._v(_vm._s(_vm.$t("submit")))]), _vm._v(" "), _vm.Submit_Processing_social ? _vm._m(1) : _vm._e()], 1)], 1)], 1)], 1), _vm._v(" "), _c("b-tab", {
    attrs: {
      title: _vm.$t("Experiences")
    }
  }, [_c("vue-good-table", {
    attrs: {
      mode: "remote",
      columns: _vm.columns_experiences,
      totalRows: _vm.totalRows_experiences,
      rows: _vm.experiences,
      "pagination-options": {
        enabled: true,
        mode: "records",
        nextLabel: "next",
        prevLabel: "prev"
      },
      styleClass: "tableOne table-hover vgt-table"
    },
    on: {
      "on-page-change": _vm.PageChange_experiences,
      "on-per-page-change": _vm.onPerPageChange_experiences
    },
    scopedSlots: _vm._u([{
      key: "table-row",
      fn: function fn(props) {
        return [props.column.field == "actions" ? _c("span", [_c("a", {
          directives: [{
            name: "b-tooltip",
            rawName: "v-b-tooltip.hover",
            modifiers: {
              hover: true
            }
          }],
          attrs: {
            title: "Edit"
          },
          on: {
            click: function click($event) {
              return _vm.Edit_Experience(props.row);
            }
          }
        }, [_c("i", {
          staticClass: "i-Edit text-25 text-success"
        })]), _vm._v(" "), _c("a", {
          directives: [{
            name: "b-tooltip",
            rawName: "v-b-tooltip.hover",
            modifiers: {
              hover: true
            }
          }],
          attrs: {
            title: "Delete"
          },
          on: {
            click: function click($event) {
              return _vm.Remove_Experience(props.row.id);
            }
          }
        }, [_c("i", {
          staticClass: "i-Close-Window text-25 text-danger"
        })])]) : _vm._e()];
      }
    }], null, false, 4183594202)
  }, [_c("div", {
    staticClass: "mt-2 mb-3",
    attrs: {
      slot: "table-actions"
    },
    slot: "table-actions"
  }, [_c("b-button", {
    staticClass: "btn-rounded",
    attrs: {
      variant: "btn btn-primary btn-icon m-1"
    },
    on: {
      click: function click($event) {
        return _vm.New_Experience();
      }
    }
  }, [_c("i", {
    staticClass: "i-Add"
  }), _vm._v("\n                  " + _vm._s(_vm.$t("Add")) + "\n                ")])], 1)])], 1), _vm._v(" "), _c("b-tab", {
    attrs: {
      title: _vm.$t("bank_account")
    }
  }, [_c("vue-good-table", {
    attrs: {
      mode: "remote",
      columns: _vm.columns_accounts,
      totalRows: _vm.totalRows_accounts,
      rows: _vm.accounts_bank,
      "pagination-options": {
        enabled: true,
        mode: "records",
        nextLabel: "next",
        prevLabel: "prev"
      },
      styleClass: "tableOne table-hover vgt-table"
    },
    on: {
      "on-page-change": _vm.PageChange_accounts,
      "on-per-page-change": _vm.onPerPageChange_accounts
    },
    scopedSlots: _vm._u([{
      key: "table-row",
      fn: function fn(props) {
        return [props.column.field == "actions" ? _c("span", [_c("a", {
          directives: [{
            name: "b-tooltip",
            rawName: "v-b-tooltip.hover",
            modifiers: {
              hover: true
            }
          }],
          attrs: {
            title: "Edit"
          },
          on: {
            click: function click($event) {
              return _vm.Edit_Account(props.row);
            }
          }
        }, [_c("i", {
          staticClass: "i-Edit text-25 text-success"
        })]), _vm._v(" "), _c("a", {
          directives: [{
            name: "b-tooltip",
            rawName: "v-b-tooltip.hover",
            modifiers: {
              hover: true
            }
          }],
          attrs: {
            title: "Delete"
          },
          on: {
            click: function click($event) {
              return _vm.Remove_Account(props.row.id);
            }
          }
        }, [_c("i", {
          staticClass: "i-Close-Window text-25 text-danger"
        })])]) : _vm._e()];
      }
    }], null, false, 3610478042)
  }, [_c("div", {
    staticClass: "mt-2 mb-3",
    attrs: {
      slot: "table-actions"
    },
    slot: "table-actions"
  }, [_c("b-button", {
    staticClass: "btn-rounded",
    attrs: {
      variant: "btn btn-primary btn-icon m-1"
    },
    on: {
      click: function click($event) {
        return _vm.New_Account();
      }
    }
  }, [_c("i", {
    staticClass: "i-Add"
  }), _vm._v("\n                  " + _vm._s(_vm.$t("Add")) + "\n                ")])], 1)])], 1)], 1)], 1)], 1), _vm._v(" "), _c("validation-observer", {
    ref: "Create_Experience"
  }, [_c("b-modal", {
    attrs: {
      "hide-footer": "",
      size: "lg",
      id: "Experience_Modal",
      title: _vm.edit_mode_experience ? _vm.$t("Edit") : _vm.$t("Add")
    }
  }, [_c("b-form", {
    on: {
      submit: function submit($event) {
        $event.preventDefault();
        return _vm.Submit_Experience.apply(null, arguments);
      }
    }
  }, [_c("b-row", [_c("b-col", {
    staticClass: "mb-2",
    attrs: {
      md: "6"
    }
  }, [_c("validation-provider", {
    attrs: {
      name: "Title",
      rules: {
        required: true
      }
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function fn(validationContext) {
        return [_c("b-form-group", {
          attrs: {
            label: _vm.$t("title") + " " + "*"
          }
        }, [_c("b-form-input", {
          attrs: {
            state: _vm.getValidationState(validationContext),
            "aria-describedby": "Title-feedback",
            label: "Title",
            placeholder: _vm.$t("Enter_title")
          },
          model: {
            value: _vm.experience.title,
            callback: function callback($$v) {
              _vm.$set(_vm.experience, "title", $$v);
            },
            expression: "experience.title"
          }
        }), _vm._v(" "), _c("b-form-invalid-feedback", {
          attrs: {
            id: "Title-feedback"
          }
        }, [_vm._v(_vm._s(validationContext.errors[0]))])], 1)];
      }
    }], null, false, 10558249)
  })], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mb-2",
    attrs: {
      md: "6"
    }
  }, [_c("validation-provider", {
    attrs: {
      name: "Company_Name",
      rules: {
        required: true
      }
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function fn(validationContext) {
        return [_c("b-form-group", {
          attrs: {
            label: _vm.$t("Company_Name") + " " + "*"
          }
        }, [_c("b-form-input", {
          attrs: {
            state: _vm.getValidationState(validationContext),
            "aria-describedby": "Company_Name-feedback",
            label: "Company_Name",
            placeholder: _vm.$t("Enter_Company_Name")
          },
          model: {
            value: _vm.experience.company_name,
            callback: function callback($$v) {
              _vm.$set(_vm.experience, "company_name", $$v);
            },
            expression: "experience.company_name"
          }
        }), _vm._v(" "), _c("b-form-invalid-feedback", {
          attrs: {
            id: "Company_Name-feedback"
          }
        }, [_vm._v(_vm._s(validationContext.errors[0]))])], 1)];
      }
    }], null, false, 1795448585)
  })], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mb-2",
    attrs: {
      md: "6"
    }
  }, [_c("b-form-group", {
    attrs: {
      label: _vm.$t("Location")
    }
  }, [_c("b-form-input", {
    attrs: {
      label: "Location",
      placeholder: _vm.$t("Enter_location")
    },
    model: {
      value: _vm.experience.location,
      callback: function callback($$v) {
        _vm.$set(_vm.experience, "location", $$v);
      },
      expression: "experience.location"
    }
  })], 1)], 1), _vm._v(" "), _c("b-col", {
    attrs: {
      md: "6"
    }
  }, [_c("validation-provider", {
    attrs: {
      name: "start_date",
      rules: {
        required: true
      }
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function fn(validationContext) {
        return [_c("b-form-group", {
          attrs: {
            label: _vm.$t("start_date") + " " + "*"
          }
        }, [_c("EthiopianDatePicker", {
          attrs: {
            id: "start_date",
            placeholder: _vm.$t("Enter_Start_date")
          },
          model: {
            value: _vm.experience.start_date,
            callback: function callback($$v) {
              _vm.$set(_vm.experience, "start_date", $$v);
            },
            expression: "experience.start_date"
          }
        }), _vm._v(" "), _c("b-form-invalid-feedback", {
          attrs: {
            id: "start_date-feedback"
          }
        }, [_vm._v(_vm._s(validationContext.errors[0]))])], 1)];
      }
    }], null, false, 836660856)
  })], 1), _vm._v(" "), _c("b-col", {
    attrs: {
      md: "6"
    }
  }, [_c("validation-provider", {
    attrs: {
      name: "Finish_Date",
      rules: {
        required: true
      }
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function fn(validationContext) {
        return [_c("b-form-group", {
          attrs: {
            label: _vm.$t("Finish_Date") + " " + "*"
          }
        }, [_c("EthiopianDatePicker", {
          attrs: {
            id: "end_date",
            placeholder: _vm.$t("Enter_Finish_date")
          },
          model: {
            value: _vm.experience.end_date,
            callback: function callback($$v) {
              _vm.$set(_vm.experience, "end_date", $$v);
            },
            expression: "experience.end_date"
          }
        }), _vm._v(" "), _c("b-form-invalid-feedback", {
          attrs: {
            id: "end_date-feedback"
          }
        }, [_vm._v(_vm._s(validationContext.errors[0]))])], 1)];
      }
    }], null, false, 3045626583)
  })], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mb-2",
    attrs: {
      lg: "6",
      md: "6",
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
      fn: function fn(_ref6) {
        var valid = _ref6.valid,
          errors = _ref6.errors;
        return _c("b-form-group", {
          attrs: {
            label: _vm.$t("Employment_type") + " " + "*"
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
            placeholder: _vm.$t("Select_Employment_type"),
            options: [{
              label: "Full-time",
              value: "full_time"
            }, {
              label: "Part-time",
              value: "part_time"
            }, {
              label: "Self-employed",
              value: "self_employed"
            }, {
              label: "Freelance",
              value: "freelance"
            }, {
              label: "Contract",
              value: "contract"
            }, {
              label: "Internship",
              value: "internship"
            }, {
              label: "Apprenticeship",
              value: "apprenticeship"
            }, {
              label: "Seasonal",
              value: "seasonal"
            }]
          },
          on: {
            input: _vm.Selected_Employment_type
          },
          model: {
            value: _vm.experience.employment_type,
            callback: function callback($$v) {
              _vm.$set(_vm.experience, "employment_type", $$v);
            },
            expression: "experience.employment_type"
          }
        }), _vm._v(" "), _c("b-form-invalid-feedback", [_vm._v(_vm._s(errors[0]))])], 1);
      }
    }], null, false, 2453220473)
  })], 1), _vm._v(" "), _c("b-col", {
    attrs: {
      md: "12"
    }
  }, [_c("b-form-group", {
    attrs: {
      label: _vm.$t("Description")
    }
  }, [_c("b-form-textarea", {
    attrs: {
      rows: "3",
      placeholder: _vm.$t("Enter_Description"),
      label: "Description"
    },
    model: {
      value: _vm.experience.description,
      callback: function callback($$v) {
        _vm.$set(_vm.experience, "description", $$v);
      },
      expression: "experience.description"
    }
  })], 1)], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mt-3",
    attrs: {
      md: "12"
    }
  }, [_c("b-button", {
    attrs: {
      variant: "primary",
      type: "submit",
      disabled: _vm.Submit_Processing_Experience
    }
  }, [_vm._v(_vm._s(_vm.$t("submit")))]), _vm._v(" "), _vm.Submit_Processing_Experience ? _vm._m(2) : _vm._e()], 1)], 1)], 1)], 1)], 1), _vm._v(" "), _c("validation-observer", {
    ref: "Create_Account"
  }, [_c("b-modal", {
    attrs: {
      "hide-footer": "",
      size: "lg",
      id: "Account_Modal",
      title: _vm.edit_mode_account ? _vm.$t("Edit") : _vm.$t("Add")
    }
  }, [_c("b-form", {
    on: {
      submit: function submit($event) {
        $event.preventDefault();
        return _vm.Submit_Account.apply(null, arguments);
      }
    }
  }, [_c("b-row", [_c("b-col", {
    staticClass: "mb-2",
    attrs: {
      md: "6"
    }
  }, [_c("validation-provider", {
    attrs: {
      name: "Bank_Name",
      rules: {
        required: true
      }
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function fn(validationContext) {
        return [_c("b-form-group", {
          attrs: {
            label: _vm.$t("Bank_Name") + " " + "*"
          }
        }, [_c("b-form-input", {
          attrs: {
            state: _vm.getValidationState(validationContext),
            "aria-describedby": "Bank_Name-feedback",
            label: "Bank_Name",
            placeholder: _vm.$t("Enter_Bank_Name")
          },
          model: {
            value: _vm.account_bank.bank_name,
            callback: function callback($$v) {
              _vm.$set(_vm.account_bank, "bank_name", $$v);
            },
            expression: "account_bank.bank_name"
          }
        }), _vm._v(" "), _c("b-form-invalid-feedback", {
          attrs: {
            id: "Bank_Name-feedback"
          }
        }, [_vm._v(_vm._s(validationContext.errors[0]))])], 1)];
      }
    }], null, false, 1820283311)
  })], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mb-2",
    attrs: {
      md: "6"
    }
  }, [_c("validation-provider", {
    attrs: {
      name: "Bank_Branch",
      rules: {
        required: true
      }
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function fn(validationContext) {
        return [_c("b-form-group", {
          attrs: {
            label: _vm.$t("Bank_Branch") + " " + "*"
          }
        }, [_c("b-form-input", {
          attrs: {
            state: _vm.getValidationState(validationContext),
            "aria-describedby": "Bank_Branch-feedback",
            label: "Bank_Branch",
            placeholder: _vm.$t("Enter_Bank_Branch")
          },
          model: {
            value: _vm.account_bank.bank_branch,
            callback: function callback($$v) {
              _vm.$set(_vm.account_bank, "bank_branch", $$v);
            },
            expression: "account_bank.bank_branch"
          }
        }), _vm._v(" "), _c("b-form-invalid-feedback", {
          attrs: {
            id: "Bank_Branch-feedback"
          }
        }, [_vm._v(_vm._s(validationContext.errors[0]))])], 1)];
      }
    }], null, false, 2668888271)
  })], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mb-2",
    attrs: {
      md: "6"
    }
  }, [_c("validation-provider", {
    attrs: {
      name: "Bank_Number",
      rules: {
        required: true
      }
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function fn(validationContext) {
        return [_c("b-form-group", {
          attrs: {
            label: _vm.$t("Bank_Number") + " " + "*"
          }
        }, [_c("b-form-input", {
          attrs: {
            state: _vm.getValidationState(validationContext),
            "aria-describedby": "Bank_Number-feedback",
            label: "Bank_Number",
            placeholder: _vm.$t("Enter_Bank_Number")
          },
          model: {
            value: _vm.account_bank.account_no,
            callback: function callback($$v) {
              _vm.$set(_vm.account_bank, "account_no", $$v);
            },
            expression: "account_bank.account_no"
          }
        }), _vm._v(" "), _c("b-form-invalid-feedback", {
          attrs: {
            id: "Bank_Number-feedback"
          }
        }, [_vm._v(_vm._s(validationContext.errors[0]))])], 1)];
      }
    }], null, false, 1412812426)
  })], 1), _vm._v(" "), _c("b-col", {
    attrs: {
      md: "12"
    }
  }, [_c("b-form-group", {
    attrs: {
      label: _vm.$t("Please_provide_any_details")
    }
  }, [_c("b-form-textarea", {
    attrs: {
      rows: "3",
      placeholder: _vm.$t("Enter_Description"),
      label: "Description"
    },
    model: {
      value: _vm.account_bank.note,
      callback: function callback($$v) {
        _vm.$set(_vm.account_bank, "note", $$v);
      },
      expression: "account_bank.note"
    }
  })], 1)], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mt-3",
    attrs: {
      md: "12"
    }
  }, [_c("b-button", {
    attrs: {
      variant: "primary",
      type: "submit",
      disabled: _vm.Submit_Processing_Bank
    }
  }, [_vm._v(_vm._s(_vm.$t("submit")))]), _vm._v(" "), _vm.Submit_Processing_Bank ? _vm._m(3) : _vm._e()], 1)], 1)], 1)], 1)], 1)], 1) : _vm._e()], 1);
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
}, function () {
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

/***/ "./resources/src/views/app/pages/hrm/employees/employee_details.vue"
/*!**************************************************************************!*\
  !*** ./resources/src/views/app/pages/hrm/employees/employee_details.vue ***!
  \**************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _employee_details_vue_vue_type_template_id_3034d6f8__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./employee_details.vue?vue&type=template&id=3034d6f8 */ "./resources/src/views/app/pages/hrm/employees/employee_details.vue?vue&type=template&id=3034d6f8");
/* harmony import */ var _employee_details_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./employee_details.vue?vue&type=script&lang=js */ "./resources/src/views/app/pages/hrm/employees/employee_details.vue?vue&type=script&lang=js");
/* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../../../../../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");





/* normalize component */
;
var component = (0,_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _employee_details_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  _employee_details_vue_vue_type_template_id_3034d6f8__WEBPACK_IMPORTED_MODULE_0__.render,
  _employee_details_vue_vue_type_template_id_3034d6f8__WEBPACK_IMPORTED_MODULE_0__.staticRenderFns,
  false,
  null,
  null,
  null
  
)

/* hot reload */
if (false) // removed by dead control flow
{ var api; }
component.options.__file = "resources/src/views/app/pages/hrm/employees/employee_details.vue"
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

/***/ "./resources/src/views/app/pages/hrm/employees/employee_details.vue?vue&type=script&lang=js"
/*!**************************************************************************************************!*\
  !*** ./resources/src/views/app/pages/hrm/employees/employee_details.vue?vue&type=script&lang=js ***!
  \**************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_lib_index_js_vue_loader_options_employee_details_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../../../../../node_modules/vue-loader/lib/index.js??vue-loader-options!./employee_details.vue?vue&type=script&lang=js */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./resources/src/views/app/pages/hrm/employees/employee_details.vue?vue&type=script&lang=js");
 /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_lib_index_js_vue_loader_options_employee_details_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]); 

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

/***/ "./resources/src/views/app/pages/hrm/employees/employee_details.vue?vue&type=template&id=3034d6f8"
/*!********************************************************************************************************!*\
  !*** ./resources/src/views/app/pages/hrm/employees/employee_details.vue?vue&type=template&id=3034d6f8 ***!
  \********************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   render: () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_employee_details_vue_vue_type_template_id_3034d6f8__WEBPACK_IMPORTED_MODULE_0__.render),
/* harmony export */   staticRenderFns: () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_employee_details_vue_vue_type_template_id_3034d6f8__WEBPACK_IMPORTED_MODULE_0__.staticRenderFns)
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_employee_details_vue_vue_type_template_id_3034d6f8__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../../../../../node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!../../../../../../../node_modules/vue-loader/lib/index.js??vue-loader-options!./employee_details.vue?vue&type=template&id=3034d6f8 */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./resources/src/views/app/pages/hrm/employees/employee_details.vue?vue&type=template&id=3034d6f8");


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