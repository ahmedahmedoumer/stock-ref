"use strict";
(self["webpackChunk"] = self["webpackChunk"] || []).push([["telegram_settings"],{

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./resources/src/views/app/pages/settings/telegram_settings.vue?vue&type=script&lang=js"
/*!**************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./resources/src/views/app/pages/settings/telegram_settings.vue?vue&type=script&lang=js ***!
  \**************************************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var vuex__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vuex */ "./node_modules/vuex/dist/vuex.esm.js");
/* harmony import */ var nprogress__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! nprogress */ "./node_modules/nprogress/nprogress.js");
/* harmony import */ var nprogress__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(nprogress__WEBPACK_IMPORTED_MODULE_1__);
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }


/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  metaInfo: {
    title: "Telegram Notifications"
  },
  data: function data() {
    return {
      isLoading: true,
      showBotToken: false,
      telegram_snapshot: null,
      SubmitProcessing: false,
      telegram_settings: {
        id: null,
        bot_token: "",
        chat_id: "",
        is_enabled: false,
        notification_types: []
      },
      telegramJoinLink: "https://t.me/zemenstockbot",
      user_notifications: [],
      users: [],
      editingUserNotif: null,
      user_notification_form: {
        user_id: "",
        name: "",
        chat_id: "",
        is_enabled: true,
        notification_types: []
      },
      viewMode: false
    };
  },
  methods: _objectSpread(_objectSpread({}, (0,vuex__WEBPACK_IMPORTED_MODULE_0__.mapActions)(["refreshUserPermissions"])), {}, {
    //------------- Submit Validation Telegram Settings
    Submit_Telegram_Settings: function Submit_Telegram_Settings() {
      var _this = this;
      this.$refs.form_telegram.validate().then(function (success) {
        if (!success) {
          _this.makeToast("danger", _this.$t("Please_fill_the_form_correctly"), _this.$t("Failed"));
        } else {
          _this.Update_Telegram_Settings();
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
    getValidationState: function getValidationState(_ref) {
      var dirty = _ref.dirty,
        validated = _ref.validated,
        _ref$valid = _ref.valid,
        valid = _ref$valid === void 0 ? null : _ref$valid;
      return dirty || validated ? valid : null;
    },
    getNotificationTypeLabel: function getNotificationTypeLabel(type) {
      var labels = {
        'sales': this.$t('Sales'),
        'purchases': this.$t('Purchases'),
        'stock_alerts': this.$t('StockAlerts'),
        'system': this.$t('SystemNotifications'),
        'transfers': this.$t('Transfers'),
        'weekly_report': this.$t('WeeklyReport'),
        'bank_transactions': this.$t('BankTransactions')
      };
      return labels[type] || type;
    },
    //---------------------------------- Update Telegram Settings ----------------\\
    Update_Telegram_Settings: function Update_Telegram_Settings() {
      var _this2 = this;
      nprogress__WEBPACK_IMPORTED_MODULE_1___default().start();
      nprogress__WEBPACK_IMPORTED_MODULE_1___default().set(0.1);
      var payload = {
        bot_token: this.telegram_settings.bot_token,
        is_enabled: this.telegram_settings.is_enabled === true || this.telegram_settings.is_enabled === 'true',
        notification_types: this.telegram_settings.notification_types
      };
      // chat_id is optional for submit; only send when filled so we don't wipe existing value
      if (this.telegram_settings.chat_id) {
        payload.chat_id = this.telegram_settings.chat_id;
      }
      if (this.telegram_settings.id) {
        axios.put("telegram_settings/".concat(this.telegram_settings.id), payload).then(function (response) {
          Fire.$emit("Event_Telegram_Settings");
          _this2.makeToast("success", _this2.$t("Successfully_Updated"), _this2.$t("Success"));
          nprogress__WEBPACK_IMPORTED_MODULE_1___default().done();
        })["catch"](function (error) {
          nprogress__WEBPACK_IMPORTED_MODULE_1___default().done();
          _this2.makeToast("danger", _this2.$t("InvalidData"), _this2.$t("Failed"));
        });
      } else {
        axios.post('telegram_settings', payload).then(function (response) {
          Fire.$emit("Event_Telegram_Settings");
          _this2.makeToast("success", _this2.$t("Successfully_Updated"), _this2.$t("Success"));
          nprogress__WEBPACK_IMPORTED_MODULE_1___default().done();
        })["catch"](function (error) {
          nprogress__WEBPACK_IMPORTED_MODULE_1___default().done();
          _this2.makeToast("danger", _this2.$t("InvalidData"), _this2.$t("Failed"));
        });
      }
    },
    //---------------------------------- Test Notification ----------------\\
    testNotification: function testNotification() {
      var _this3 = this;
      nprogress__WEBPACK_IMPORTED_MODULE_1___default().start();
      nprogress__WEBPACK_IMPORTED_MODULE_1___default().set(0.1);
      axios.post("telegram_settings/test", {
        bot_token: this.telegram_settings.bot_token,
        chat_id: this.telegram_settings.chat_id
      }).then(function (response) {
        _this3.makeToast("success", _this3.$t("TestNotificationSent"), _this3.$t("Success"));
        nprogress__WEBPACK_IMPORTED_MODULE_1___default().done();
      })["catch"](function (error) {
        nprogress__WEBPACK_IMPORTED_MODULE_1___default().done();
        _this3.makeToast("danger", _this3.$t("TestNotificationFailed"), _this3.$t("Failed"));
      });
    },
    //---------------------------------- Get Telegram Settings ----------------\\ 
    get_Telegram_Settings: function get_Telegram_Settings() {
      var _this4 = this;
      axios.get("get_telegram_settings").then(function (response) {
        if (response.data.telegram_settings) {
          _this4.telegram_settings = response.data.telegram_settings;
          // Ensure notification_types is an array
          if (!Array.isArray(_this4.telegram_settings.notification_types)) {
            _this4.telegram_settings.notification_types = [];
          }
          // Convert is_enabled to boolean if needed
          if (typeof _this4.telegram_settings.is_enabled === 'number') {
            _this4.telegram_settings.is_enabled = _this4.telegram_settings.is_enabled === 1;
          }
        } else {
          // Initialize with default values if no settings exist
          _this4.telegram_settings = {
            id: null,
            bot_token: "",
            chat_id: "",
            is_enabled: false,
            notification_types: []
          };
        }
        // snapshot for "Saved/Unsaved changes" UX
        _this4.telegram_snapshot = JSON.parse(JSON.stringify(_this4.telegram_settings));
        _this4.isLoading = false;
      })["catch"](function (error) {
        _this4.isLoading = false;
      });
    },
    //---------------------------------- Get User Notifications ----------------\\
    get_User_Notifications: function get_User_Notifications() {
      var _this5 = this;
      axios.get("telegram_user_notifications").then(function (response) {
        _this5.user_notifications = response.data.user_notifications || [];
      })["catch"](function (error) {
        console.error('Error fetching user notifications:', error);
      });
    },
    //---------------------------------- Get Users ----------------\\
    get_Users: function get_Users() {
      var _this6 = this;
      axios.get("users_for_telegram").then(function (response) {
        _this6.users = response.data.users || [];
      })["catch"](function (error) {
        console.error('Error fetching users:', error);
      });
    },
    //---------------------------------- Show Add User Modal ----------------\\
    showAddUserModal: function showAddUserModal() {
      this.editingUserNotif = null;
      this.viewMode = false;
      this.user_notification_form = {
        user_id: "",
        name: "",
        chat_id: "",
        is_enabled: true,
        notification_types: []
      };
      this.$bvModal.show('userNotificationModal');
    },
    //---------------------------------- View User Notification ----------------\\
    viewUserNotification: function viewUserNotification(userNotif) {
      this.editingUserNotif = userNotif;
      this.user_notification_form = {
        user_id: userNotif.user_id,
        name: userNotif.name,
        chat_id: userNotif.chat_id,
        is_enabled: userNotif.is_enabled === 1 || userNotif.is_enabled === true,
        notification_types: Array.isArray(userNotif.notification_types) ? userNotif.notification_types : []
      };
      // Show modal in view-only mode
      this.viewMode = true;
      this.$bvModal.show('userNotificationModal');
    },
    //---------------------------------- Edit User Notification ----------------\\
    editUserNotification: function editUserNotification(userNotif) {
      this.editingUserNotif = userNotif;
      this.user_notification_form = {
        user_id: userNotif.user_id,
        name: userNotif.name,
        chat_id: userNotif.chat_id,
        is_enabled: userNotif.is_enabled === 1 || userNotif.is_enabled === true,
        notification_types: Array.isArray(userNotif.notification_types) ? userNotif.notification_types : []
      };
      // Enable edit mode
      this.viewMode = false;
      this.$bvModal.show('userNotificationModal');
    },
    //---------------------------------- Close User Modal ----------------\\
    closeUserModal: function closeUserModal() {
      this.$bvModal.hide('userNotificationModal');
      this.editingUserNotif = null;
      this.viewMode = false;
      this.user_notification_form = {
        user_id: "",
        name: "",
        chat_id: "",
        is_enabled: true,
        notification_types: []
      };
    },
    //---------------------------------- Submit User Notification ----------------\\
    Submit_User_Notification: function Submit_User_Notification() {
      var _this7 = this;
      this.$refs.form_user_notif.validate().then(function (success) {
        if (!success) {
          _this7.makeToast("danger", _this7.$t("Please_fill_the_form_correctly"), _this7.$t("Failed"));
        } else {
          _this7.SubmitProcessing = true;
          nprogress__WEBPACK_IMPORTED_MODULE_1___default().start();
          nprogress__WEBPACK_IMPORTED_MODULE_1___default().set(0.1);
          if (_this7.editingUserNotif) {
            // Update
            axios.put("telegram_user_notifications/".concat(_this7.editingUserNotif.id), _this7.user_notification_form).then(function (response) {
              _this7.makeToast("success", "User notification updated successfully", "Success");
              _this7.get_User_Notifications();
              _this7.closeUserModal();
              nprogress__WEBPACK_IMPORTED_MODULE_1___default().done();
              _this7.SubmitProcessing = false;
            })["catch"](function (error) {
              _this7.makeToast("danger", "Failed to update user notification", "Failed");
              nprogress__WEBPACK_IMPORTED_MODULE_1___default().done();
              _this7.SubmitProcessing = false;
            });
          } else {
            // Create
            axios.post('telegram_user_notifications', _this7.user_notification_form).then(function (response) {
              _this7.makeToast("success", "User notification created successfully", "Success");
              _this7.get_User_Notifications();
              _this7.closeUserModal();
              nprogress__WEBPACK_IMPORTED_MODULE_1___default().done();
              _this7.SubmitProcessing = false;
            })["catch"](function (error) {
              _this7.makeToast("danger", "Failed to create user notification", "Failed");
              nprogress__WEBPACK_IMPORTED_MODULE_1___default().done();
              _this7.SubmitProcessing = false;
            });
          }
        }
      });
    },
    //---------------------------------- Delete User Notification ----------------\\
    deleteUserNotification: function deleteUserNotification(id) {
      var _this8 = this;
      var title = this.fallbackT("Delete.Title", "Are you sure?");
      var text = this.fallbackT("Delete.Text", "You won't be able to revert this!");
      var confirmBtn = this.fallbackT("Delete.confirmButtonText", "Yes, delete it!");
      var cancelBtn = this.fallbackT("Delete.cancelButtonText", "Cancel");
      this.$swal({
        title: title,
        text: text,
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        cancelButtonText: cancelBtn,
        confirmButtonText: confirmBtn
      }).then(function (result) {
        if (result.value) {
          nprogress__WEBPACK_IMPORTED_MODULE_1___default().start();
          nprogress__WEBPACK_IMPORTED_MODULE_1___default().set(0.1);
          axios["delete"]("telegram_user_notifications/".concat(id)).then(function (response) {
            _this8.makeToast("success", _this8.fallbackT("Delete.Deleted", "Deleted!"), _this8.fallbackT("Success", "Success"));
            _this8.get_User_Notifications();
            nprogress__WEBPACK_IMPORTED_MODULE_1___default().done();
          })["catch"](function (error) {
            _this8.makeToast("danger", _this8.fallbackT("Delete.Failed", "Failed"), _this8.fallbackT("Failed", "Failed"));
            nprogress__WEBPACK_IMPORTED_MODULE_1___default().done();
          });
        }
      });
    },
    // Fallback translator to avoid showing raw keys if missing
    fallbackT: function fallbackT(key, fallbackText) {
      var translated = this.$t(key);
      return translated === key ? fallbackText : translated;
    }
  }),
  //end Methods

  computed: {
    isTelegramDirty: function isTelegramDirty() {
      if (!this.telegram_snapshot) return false;
      var current = {
        bot_token: this.telegram_settings.bot_token || "",
        chat_id: this.telegram_settings.chat_id || "",
        is_enabled: !!this.telegram_settings.is_enabled
      };
      var snap = {
        bot_token: this.telegram_snapshot.bot_token || "",
        chat_id: this.telegram_snapshot.chat_id || "",
        is_enabled: !!this.telegram_snapshot.is_enabled
      };
      return JSON.stringify(current) !== JSON.stringify(snap);
    }
  },
  //----------------------------- Created function-------------------

  created: function created() {
    var _this9 = this;
    this.get_Telegram_Settings();
    this.get_User_Notifications();
    this.get_Users();
    Fire.$on("Event_Telegram_Settings", function () {
      _this9.get_Telegram_Settings();
      _this9.get_User_Notifications();
    });
  }
});

/***/ },

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./resources/src/views/app/pages/settings/telegram_settings.vue?vue&type=template&id=4f332a5c"
/*!*************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./resources/src/views/app/pages/settings/telegram_settings.vue?vue&type=template&id=4f332a5c ***!
  \*************************************************************************************************************************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   render: () => (/* binding */ render),
/* harmony export */   staticRenderFns: () => (/* binding */ staticRenderFns)
/* harmony export */ });
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
var render = function render() {
  var _vm = this,
    _c = _vm._self._c;
  return _c("div", {
    staticClass: "main-content"
  }, [_c("breadcumb", {
    attrs: {
      page: _vm.$t("TelegramNotifications"),
      folder: _vm.$t("Settings")
    }
  }), _vm._v(" "), _vm.isLoading ? _c("div", {
    staticClass: "loading_page spinner spinner-primary mr-3"
  }) : _vm._e(), _vm._v(" "), !_vm.isLoading ? _c("validation-observer", {
    ref: "form_telegram"
  }, [_c("b-form", [_c("input", {
    directives: [{
      name: "model",
      rawName: "v-model",
      value: _vm.telegram_settings.bot_token,
      expression: "telegram_settings.bot_token"
    }],
    attrs: {
      type: "hidden"
    },
    domProps: {
      value: _vm.telegram_settings.bot_token
    },
    on: {
      input: function input($event) {
        if ($event.target.composing) return;
        _vm.$set(_vm.telegram_settings, "bot_token", $event.target.value);
      }
    }
  }), _vm._v(" "), _c("b-row", {
    staticClass: "mt-4"
  }, [_c("b-col", {
    attrs: {
      lg: "12",
      md: "12",
      sm: "12"
    }
  }, [_c("b-card", {
    attrs: {
      "no-body": ""
    }
  }, [_c("b-card-body", [_c("b-row", {
    staticClass: "mb-4"
  }, [_c("b-col", {
    attrs: {
      md: "12"
    }
  }, [_c("label", {
    staticClass: "switch switch-primary mb-0"
  }, [_c("input", {
    directives: [{
      name: "model",
      rawName: "v-model",
      value: _vm.telegram_settings.is_enabled,
      expression: "telegram_settings.is_enabled"
    }],
    attrs: {
      type: "checkbox"
    },
    domProps: _defineProperty({
      checked: _vm.telegram_settings.is_enabled
    }, "checked", Array.isArray(_vm.telegram_settings.is_enabled) ? _vm._i(_vm.telegram_settings.is_enabled, null) > -1 : _vm.telegram_settings.is_enabled),
    on: {
      change: function change($event) {
        var $$a = _vm.telegram_settings.is_enabled,
          $$el = $event.target,
          $$c = $$el.checked ? true : false;
        if (Array.isArray($$a)) {
          var $$v = null,
            $$i = _vm._i($$a, $$v);
          if ($$el.checked) {
            $$i < 0 && _vm.$set(_vm.telegram_settings, "is_enabled", $$a.concat([$$v]));
          } else {
            $$i > -1 && _vm.$set(_vm.telegram_settings, "is_enabled", $$a.slice(0, $$i).concat($$a.slice($$i + 1)));
          }
        } else {
          _vm.$set(_vm.telegram_settings, "is_enabled", $$c);
        }
      }
    }
  }), _vm._v(" "), _c("span", {
    staticClass: "slider"
  })]), _vm._v(" "), _c("span", {
    staticClass: "ml-2"
  }, [_vm._v(_vm._s(_vm.$t("EnableTelegramNotifications")))])])], 1), _vm._v(" "), _c("b-row", {
    staticClass: "mb-4"
  }, [_c("b-col", {
    attrs: {
      md: "12"
    }
  }, [_c("h6", {
    staticClass: "mb-3"
  }, [_vm._v(_vm._s(_vm.$t("SetupSteps")))]), _vm._v(" "), _c("ol", {
    staticClass: "pl-3"
  }, [_c("li", {
    staticClass: "mb-2"
  }, [_c("strong", [_vm._v(_vm._s(_vm.$t("Step1")) + ":")]), _vm._v(" " + _vm._s(_vm.$t("Step1Description")) + "\n                      "), _c("a", {
    staticClass: "ml-1",
    attrs: {
      href: _vm.telegramJoinLink,
      target: "_blank",
      rel: "noopener"
    }
  }, [_vm._v("@zemenstockbot")])]), _vm._v(" "), _c("li", {
    staticClass: "mb-2"
  }, [_c("strong", [_vm._v(_vm._s(_vm.$t("Step2")) + ":")]), _vm._v(" " + _vm._s(_vm.$t("Step2Description")) + "\n                      "), _c("a", {
    staticClass: "ml-1",
    attrs: {
      href: "https://t.me/userinfobot",
      target: "_blank",
      rel: "noopener"
    }
  }, [_vm._v("@userinfobot")])]), _vm._v(" "), _c("li", {
    staticClass: "mb-2"
  }, [_c("strong", [_vm._v(_vm._s(_vm.$t("Step3")) + ":")]), _vm._v(" " + _vm._s(_vm.$t("Step3Description")) + "\n                    ")]), _vm._v(" "), _c("li", {
    staticClass: "mb-2"
  }, [_c("strong", [_vm._v(_vm._s(_vm.$t("Step4")) + ":")]), _vm._v(" " + _vm._s(_vm.$t("Step4Description")) + "\n                    ")]), _vm._v(" "), _c("li", {
    staticClass: "mb-2"
  }, [_c("strong", [_vm._v(_vm._s(_vm.$t("Step5")) + ":")]), _vm._v(" " + _vm._s(_vm.$t("Step5Description")) + "\n                    ")])]), _vm._v(" "), _c("p", {
    staticClass: "text-muted mt-2"
  }, [_c("i", {
    staticClass: "i-Info-Circle mr-1"
  }), _vm._v("\n                    " + _vm._s(_vm.$t("ChatIDTutorialHint")) + " \n                    "), _c("a", {
    staticClass: "ml-1",
    attrs: {
      href: "https://www.youtube.com/shorts/b81_8ekbKpg?feature=share",
      target: "_blank",
      rel: "noopener"
    }
  }, [_vm._v(_vm._s(_vm.$t("ViewTutorial")))])])])], 1), _vm._v(" "), _c("b-row", [_c("b-col", {
    staticClass: "mb-3",
    attrs: {
      lg: "6",
      md: "6",
      sm: "12"
    }
  }, [_c("validation-provider", {
    attrs: {
      name: "chat_id",
      rules: {}
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function fn(validationContext) {
        return [_c("b-form-group", {
          attrs: {
            label: _vm.$t("ChatID")
          }
        }, [_c("b-input-group", [_c("b-form-input", {
          attrs: {
            state: _vm.getValidationState(validationContext),
            "aria-describedby": "chat_id-feedback",
            placeholder: _vm.$t("ChatID")
          },
          model: {
            value: _vm.telegram_settings.chat_id,
            callback: function callback($$v) {
              _vm.$set(_vm.telegram_settings, "chat_id", $$v);
            },
            expression: "telegram_settings.chat_id"
          }
        }), _vm._v(" "), _c("b-input-group-append", [_c("b-button", {
          attrs: {
            variant: "info",
            disabled: !_vm.telegram_settings.bot_token || !_vm.telegram_settings.chat_id
          },
          on: {
            click: _vm.testNotification
          }
        }, [_vm._v("\n                            " + _vm._s(_vm.$t("TestNotification")) + "\n                          ")])], 1)], 1), _vm._v(" "), _c("b-form-invalid-feedback", {
          attrs: {
            id: "chat_id-feedback"
          }
        }, [_vm._v("\n                        " + _vm._s(validationContext.errors[0]) + "\n                      ")])], 1)];
      }
    }], null, false, 1018642523)
  })], 1)], 1)], 1)], 1)], 1)], 1)], 1)], 1) : _vm._e(), _vm._v(" "), !_vm.isLoading ? _c("b-row", {
    staticClass: "mt-4"
  }, [_c("b-col", {
    attrs: {
      lg: "12",
      md: "12",
      sm: "12"
    }
  }, [_c("b-card", {
    attrs: {
      "no-body": "",
      header: _vm.$t("NotificationTypesByCategory")
    }
  }, [_c("b-card-body", [_c("b-row", [_c("b-col", {
    attrs: {
      md: "6"
    }
  }, [_c("h6", [_vm._v("💰 " + _vm._s(_vm.$t("SalesAndPayments")))]), _vm._v(" "), _c("ul", [_c("li", [_vm._v(_vm._s(_vm.$t("SalesCreated")))]), _vm._v(" "), _c("li", [_vm._v(_vm._s(_vm.$t("SaleReturns")))]), _vm._v(" "), _c("li", [_vm._v(_vm._s(_vm.$t("SalePayments")))])])]), _vm._v(" "), _c("b-col", {
    attrs: {
      md: "6"
    }
  }, [_c("h6", [_vm._v("📦 " + _vm._s(_vm.$t("PurchasesAndPayments")))]), _vm._v(" "), _c("ul", [_c("li", [_vm._v(_vm._s(_vm.$t("PurchasesCreated")))]), _vm._v(" "), _c("li", [_vm._v(_vm._s(_vm.$t("PurchaseReturns")))]), _vm._v(" "), _c("li", [_vm._v(_vm._s(_vm.$t("PurchasePayments")))])])]), _vm._v(" "), _c("b-col", {
    staticClass: "mt-3",
    attrs: {
      md: "6"
    }
  }, [_c("h6", [_vm._v("⚠️ " + _vm._s(_vm.$t("StockAlertsCategory")))]), _vm._v(" "), _c("ul", [_c("li", [_vm._v(_vm._s(_vm.$t("LowStockWarnings")))]), _vm._v(" "), _c("li", [_vm._v(_vm._s(_vm.$t("StockAlertThresholdReached")))])])]), _vm._v(" "), _c("b-col", {
    staticClass: "mt-3",
    attrs: {
      md: "6"
    }
  }, [_c("h6", [_vm._v("👥 " + _vm._s(_vm.$t("SystemAndUsers")))]), _vm._v(" "), _c("ul", [_c("li", [_vm._v(_vm._s(_vm.$t("NewCustomers")))]), _vm._v(" "), _c("li", [_vm._v(_vm._s(_vm.$t("NewSuppliers")))]), _vm._v(" "), _c("li", [_vm._v(_vm._s(_vm.$t("NewUsers")))])])]), _vm._v(" "), _c("b-col", {
    staticClass: "mt-3",
    attrs: {
      md: "6"
    }
  }, [_c("h6", [_vm._v("📊 " + _vm._s(_vm.$t("Reports")))]), _vm._v(" "), _c("ul", [_c("li", [_vm._v(_vm._s(_vm.$t("WeeklyBusinessReport")))])])]), _vm._v(" "), _c("b-col", {
    staticClass: "mt-3",
    attrs: {
      md: "6"
    }
  }, [_c("h6", [_vm._v("🔁 " + _vm._s(_vm.$t("Transfers")))]), _vm._v(" "), _c("ul", [_c("li", [_vm._v(_vm._s(_vm.$t("Transfers")))])])]), _vm._v(" "), _c("b-col", {
    staticClass: "mt-3",
    attrs: {
      md: "6"
    }
  }, [_c("h6", [_vm._v("🏦 " + _vm._s(_vm.$t("Banking")))]), _vm._v(" "), _c("ul", [_c("li", [_vm._v(_vm._s(_vm.$t("BankTransactions")))])])])], 1)], 1)], 1)], 1)], 1) : _vm._e(), _vm._v(" "), !_vm.isLoading ? _c("b-row", {
    staticClass: "mt-4"
  }, [_c("b-col", {
    attrs: {
      lg: "12",
      md: "12",
      sm: "12"
    }
  }, [_c("b-card", {
    attrs: {
      "no-body": "",
      header: _vm.$t("UserTelegramNotifications")
    }
  }, [_c("b-card-body", [_c("b-button", {
    staticClass: "mb-3",
    attrs: {
      variant: "success"
    },
    on: {
      click: _vm.showAddUserModal
    }
  }, [_c("i", {
    staticClass: "i-Add"
  }), _vm._v(" " + _vm._s(_vm.$t("AddUserNotification")) + "\n          ")]), _vm._v(" "), _c("div", {
    staticClass: "table-responsive"
  }, [_c("table", {
    staticClass: "table table-hover"
  }, [_c("thead", [_c("tr", [_c("th", [_vm._v(_vm._s(_vm.$t("User")))]), _vm._v(" "), _c("th", [_vm._v(_vm._s(_vm.$t("Name")))]), _vm._v(" "), _c("th", [_vm._v(_vm._s(_vm.$t("ChatID")))]), _vm._v(" "), _c("th", [_vm._v(_vm._s(_vm.$t("NotificationTypes")))]), _vm._v(" "), _c("th", [_vm._v(_vm._s(_vm.$t("Status")))]), _vm._v(" "), _c("th", [_vm._v(_vm._s(_vm.$t("Actions")))])])]), _vm._v(" "), _c("tbody", [_vm._l(_vm.user_notifications, function (userNotif) {
    return _c("tr", {
      key: userNotif.id
    }, [_c("td", [_vm._v(_vm._s(userNotif.user ? userNotif.user.username : "N/A"))]), _vm._v(" "), _c("td", [_vm._v(_vm._s(userNotif.name))]), _vm._v(" "), _c("td", [_vm._v(_vm._s(userNotif.chat_id))]), _vm._v(" "), _c("td", [_vm._l(userNotif.notification_types, function (type, index) {
      return _c("span", {
        key: index,
        staticClass: "badge badge-primary mr-1"
      }, [_vm._v("\n                      " + _vm._s(_vm.getNotificationTypeLabel(type)) + "\n                    ")]);
    }), _vm._v(" "), !userNotif.notification_types || userNotif.notification_types.length === 0 ? _c("span", {
      staticClass: "text-muted"
    }, [_vm._v(_vm._s(_vm.$t("None")))]) : _vm._e()], 2), _vm._v(" "), _c("td", [_c("span", {
      "class": userNotif.is_enabled ? "badge badge-success" : "badge badge-danger"
    }, [_vm._v("\n                      " + _vm._s(userNotif.is_enabled ? _vm.$t("Enabled") : _vm.$t("Disabled")) + "\n                    ")])]), _vm._v(" "), _c("td", [_c("a", {
      directives: [{
        name: "b-tooltip",
        rawName: "v-b-tooltip.hover",
        modifiers: {
          hover: true
        }
      }],
      staticClass: "cursor-pointer mr-2",
      attrs: {
        title: _vm.$t("View")
      },
      on: {
        click: function click($event) {
          return _vm.viewUserNotification(userNotif);
        }
      }
    }, [_c("i", {
      staticClass: "i-Eye text-25 text-info"
    })]), _vm._v(" "), _c("a", {
      directives: [{
        name: "b-tooltip",
        rawName: "v-b-tooltip.hover",
        modifiers: {
          hover: true
        }
      }],
      staticClass: "cursor-pointer mr-2",
      attrs: {
        title: _vm.$t("Edit")
      },
      on: {
        click: function click($event) {
          return _vm.editUserNotification(userNotif);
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
      staticClass: "cursor-pointer",
      attrs: {
        title: _vm.$t("DeleteButton")
      },
      on: {
        click: function click($event) {
          return _vm.deleteUserNotification(userNotif.id);
        }
      }
    }, [_c("i", {
      staticClass: "i-Close-Window text-25 text-danger"
    })])])]);
  }), _vm._v(" "), !_vm.user_notifications || _vm.user_notifications.length === 0 ? _c("tr", [_c("td", {
    staticClass: "text-center text-muted",
    attrs: {
      colspan: "6"
    }
  }, [_vm._v(_vm._s(_vm.$t("NoUserNotificationsConfigured")))])]) : _vm._e()], 2)])])], 1)], 1)], 1)], 1) : _vm._e(), _vm._v(" "), _c("b-modal", {
    attrs: {
      id: "userNotificationModal",
      title: _vm.viewMode ? _vm.$t("View") + " " + _vm.$t("UserTelegramNotifications") : _vm.editingUserNotif ? _vm.$t("EditUserNotification") : _vm.$t("AddEditUserNotification"),
      "hide-footer": "",
      size: "lg"
    }
  }, [_c("validation-observer", {
    ref: "form_user_notif"
  }, [_c("b-form", {
    on: {
      submit: function submit($event) {
        $event.preventDefault();
        return _vm.Submit_User_Notification.apply(null, arguments);
      }
    }
  }, [_c("b-row", [_c("b-col", {
    attrs: {
      md: "12"
    }
  }, [_c("validation-provider", {
    attrs: {
      name: "user_id",
      rules: "required"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function fn(validationContext) {
        return [_c("b-form-group", {
          attrs: {
            label: _vm.$t("User") + " *"
          }
        }, [_c("b-form-select", {
          attrs: {
            state: _vm.getValidationState(validationContext),
            disabled: _vm.editingUserNotif || _vm.viewMode
          },
          model: {
            value: _vm.user_notification_form.user_id,
            callback: function callback($$v) {
              _vm.$set(_vm.user_notification_form, "user_id", $$v);
            },
            expression: "user_notification_form.user_id"
          }
        }, [_c("option", {
          attrs: {
            value: ""
          }
        }, [_vm._v(_vm._s(_vm.$t("SelectUser")))]), _vm._v(" "), _vm._l(_vm.users, function (user) {
          return _c("option", {
            key: user.id,
            domProps: {
              value: user.id
            }
          }, [_vm._v("\n                    " + _vm._s(user.username) + " (" + _vm._s(user.email) + ")\n                  ")]);
        })], 2), _vm._v(" "), _c("b-form-invalid-feedback", [_vm._v(_vm._s(validationContext.errors[0]))])], 1)];
      }
    }])
  })], 1), _vm._v(" "), _c("b-col", {
    attrs: {
      md: "12"
    }
  }, [_c("validation-provider", {
    attrs: {
      name: "name",
      rules: "required"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function fn(validationContext) {
        return [_c("b-form-group", {
          attrs: {
            label: _vm.$t("DisplayName") + " *"
          }
        }, [_c("b-form-input", {
          attrs: {
            state: _vm.getValidationState(validationContext),
            placeholder: _vm.$t("DisplayName"),
            disabled: _vm.viewMode
          },
          model: {
            value: _vm.user_notification_form.name,
            callback: function callback($$v) {
              _vm.$set(_vm.user_notification_form, "name", $$v);
            },
            expression: "user_notification_form.name"
          }
        }), _vm._v(" "), _c("b-form-invalid-feedback", [_vm._v(_vm._s(validationContext.errors[0]))])], 1)];
      }
    }])
  })], 1), _vm._v(" "), _c("b-col", {
    attrs: {
      md: "12"
    }
  }, [_c("validation-provider", {
    attrs: {
      name: "chat_id",
      rules: "required"
    },
    scopedSlots: _vm._u([{
      key: "default",
      fn: function fn(validationContext) {
        return [_c("b-form-group", {
          attrs: {
            label: _vm.$t("TelegramChatID") + " *"
          }
        }, [_c("b-form-input", {
          attrs: {
            state: _vm.getValidationState(validationContext),
            placeholder: _vm.$t("EnterTelegramChatID"),
            disabled: _vm.viewMode
          },
          model: {
            value: _vm.user_notification_form.chat_id,
            callback: function callback($$v) {
              _vm.$set(_vm.user_notification_form, "chat_id", $$v);
            },
            expression: "user_notification_form.chat_id"
          }
        }), _vm._v(" "), _c("b-form-invalid-feedback", [_vm._v(_vm._s(validationContext.errors[0]))]), _vm._v(" "), _c("p", {
          staticClass: "text-muted small"
        }, [_vm._v(_vm._s(_vm.$t("GetYourChatID")))])], 1)];
      }
    }])
  })], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mt-3",
    attrs: {
      md: "12"
    }
  }, [_c("b-form-group", {
    attrs: {
      label: _vm.$t("EnableNotifications")
    }
  }, [_c("label", {
    staticClass: "switch switch-primary mr-3"
  }, [_c("input", {
    directives: [{
      name: "model",
      rawName: "v-model",
      value: _vm.user_notification_form.is_enabled,
      expression: "user_notification_form.is_enabled"
    }],
    attrs: {
      type: "checkbox",
      disabled: _vm.viewMode
    },
    domProps: {
      checked: Array.isArray(_vm.user_notification_form.is_enabled) ? _vm._i(_vm.user_notification_form.is_enabled, null) > -1 : _vm.user_notification_form.is_enabled
    },
    on: {
      change: function change($event) {
        var $$a = _vm.user_notification_form.is_enabled,
          $$el = $event.target,
          $$c = $$el.checked ? true : false;
        if (Array.isArray($$a)) {
          var $$v = null,
            $$i = _vm._i($$a, $$v);
          if ($$el.checked) {
            $$i < 0 && _vm.$set(_vm.user_notification_form, "is_enabled", $$a.concat([$$v]));
          } else {
            $$i > -1 && _vm.$set(_vm.user_notification_form, "is_enabled", $$a.slice(0, $$i).concat($$a.slice($$i + 1)));
          }
        } else {
          _vm.$set(_vm.user_notification_form, "is_enabled", $$c);
        }
      }
    }
  }), _vm._v(" "), _c("span", {
    staticClass: "slider"
  })])])], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mt-3",
    attrs: {
      md: "12"
    }
  }, [_c("b-form-group", {
    attrs: {
      label: _vm.$t("NotificationTypes")
    }
  }, [_c("b-form-checkbox-group", {
    attrs: {
      disabled: _vm.viewMode
    },
    model: {
      value: _vm.user_notification_form.notification_types,
      callback: function callback($$v) {
        _vm.$set(_vm.user_notification_form, "notification_types", $$v);
      },
      expression: "user_notification_form.notification_types"
    }
  }, [_c("b-row", [_c("b-col", {
    attrs: {
      md: "6"
    }
  }, [_c("h6", [_vm._v("💰 " + _vm._s(_vm.$t("SalesAndPayments")))]), _vm._v(" "), _c("b-form-checkbox", {
    attrs: {
      value: "sales"
    }
  }, [_vm._v(_vm._s(_vm.$t("SalesNotifications")))])], 1), _vm._v(" "), _c("b-col", {
    attrs: {
      md: "6"
    }
  }, [_c("h6", [_vm._v("📦 " + _vm._s(_vm.$t("PurchasesAndPayments")))]), _vm._v(" "), _c("b-form-checkbox", {
    attrs: {
      value: "purchases"
    }
  }, [_vm._v(_vm._s(_vm.$t("PurchaseNotifications")))])], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mt-2",
    attrs: {
      md: "6"
    }
  }, [_c("h6", [_vm._v("⚠️ " + _vm._s(_vm.$t("StockAlertsCategory")))]), _vm._v(" "), _c("b-form-checkbox", {
    attrs: {
      value: "stock_alerts"
    }
  }, [_vm._v(_vm._s(_vm.$t("StockAlerts")))])], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mt-2",
    attrs: {
      md: "6"
    }
  }, [_c("h6", [_vm._v("👥 " + _vm._s(_vm.$t("SystemAndUsers")))]), _vm._v(" "), _c("b-form-checkbox", {
    attrs: {
      value: "system"
    }
  }, [_vm._v(_vm._s(_vm.$t("SystemNotifications")))])], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mt-2",
    attrs: {
      md: "6"
    }
  }, [_c("h6", [_vm._v("🔁 " + _vm._s(_vm.$t("Transfers")))]), _vm._v(" "), _c("b-form-checkbox", {
    attrs: {
      value: "transfers"
    }
  }, [_vm._v(_vm._s(_vm.$t("TransferNotifications") || _vm.$t("Transfers")))])], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mt-2",
    attrs: {
      md: "6"
    }
  }, [_c("h6", [_vm._v("📊 " + _vm._s(_vm.$t("Reports")))]), _vm._v(" "), _c("b-form-checkbox", {
    attrs: {
      value: "weekly_report"
    }
  }, [_vm._v(_vm._s(_vm.$t("WeeklyReport")))])], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mt-2",
    attrs: {
      md: "6"
    }
  }, [_c("h6", [_vm._v("🏦 " + _vm._s(_vm.$t("Banking")))]), _vm._v(" "), _c("b-form-checkbox", {
    attrs: {
      value: "bank_transactions"
    }
  }, [_vm._v(_vm._s(_vm.$t("BankTransactions")))])], 1)], 1)], 1)], 1)], 1), _vm._v(" "), _c("b-col", {
    staticClass: "mt-3",
    attrs: {
      md: "12"
    }
  }, [!_vm.viewMode ? _c("b-button", {
    attrs: {
      variant: "primary",
      type: "submit",
      disabled: _vm.SubmitProcessing
    }
  }, [_vm._v("\n              " + _vm._s(_vm.editingUserNotif ? _vm.$t("Update") : _vm.$t("Create")) + "\n            ")]) : _vm._e(), _vm._v(" "), _c("b-button", {
    staticClass: "ml-2",
    attrs: {
      variant: "secondary"
    },
    on: {
      click: _vm.closeUserModal
    }
  }, [_vm._v(_vm._s(_vm.$t("Cancel")))])], 1)], 1)], 1)], 1)], 1)], 1);
};
var staticRenderFns = [];
render._withStripped = true;


/***/ },

/***/ "./resources/src/views/app/pages/settings/telegram_settings.vue"
/*!**********************************************************************!*\
  !*** ./resources/src/views/app/pages/settings/telegram_settings.vue ***!
  \**********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _telegram_settings_vue_vue_type_template_id_4f332a5c__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./telegram_settings.vue?vue&type=template&id=4f332a5c */ "./resources/src/views/app/pages/settings/telegram_settings.vue?vue&type=template&id=4f332a5c");
/* harmony import */ var _telegram_settings_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./telegram_settings.vue?vue&type=script&lang=js */ "./resources/src/views/app/pages/settings/telegram_settings.vue?vue&type=script&lang=js");
/* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../../../../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");





/* normalize component */
;
var component = (0,_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _telegram_settings_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  _telegram_settings_vue_vue_type_template_id_4f332a5c__WEBPACK_IMPORTED_MODULE_0__.render,
  _telegram_settings_vue_vue_type_template_id_4f332a5c__WEBPACK_IMPORTED_MODULE_0__.staticRenderFns,
  false,
  null,
  null,
  null
  
)

/* hot reload */
if (false) // removed by dead control flow
{ var api; }
component.options.__file = "resources/src/views/app/pages/settings/telegram_settings.vue"
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (component.exports);

/***/ },

/***/ "./resources/src/views/app/pages/settings/telegram_settings.vue?vue&type=script&lang=js"
/*!**********************************************************************************************!*\
  !*** ./resources/src/views/app/pages/settings/telegram_settings.vue?vue&type=script&lang=js ***!
  \**********************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_lib_index_js_vue_loader_options_telegram_settings_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../../../../node_modules/vue-loader/lib/index.js??vue-loader-options!./telegram_settings.vue?vue&type=script&lang=js */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./resources/src/views/app/pages/settings/telegram_settings.vue?vue&type=script&lang=js");
 /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_lib_index_js_vue_loader_options_telegram_settings_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ },

/***/ "./resources/src/views/app/pages/settings/telegram_settings.vue?vue&type=template&id=4f332a5c"
/*!****************************************************************************************************!*\
  !*** ./resources/src/views/app/pages/settings/telegram_settings.vue?vue&type=template&id=4f332a5c ***!
  \****************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   render: () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_telegram_settings_vue_vue_type_template_id_4f332a5c__WEBPACK_IMPORTED_MODULE_0__.render),
/* harmony export */   staticRenderFns: () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_telegram_settings_vue_vue_type_template_id_4f332a5c__WEBPACK_IMPORTED_MODULE_0__.staticRenderFns)
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_telegram_settings_vue_vue_type_template_id_4f332a5c__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../../../../node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!../../../../../../node_modules/vue-loader/lib/index.js??vue-loader-options!./telegram_settings.vue?vue&type=template&id=4f332a5c */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./resources/src/views/app/pages/settings/telegram_settings.vue?vue&type=template&id=4f332a5c");


/***/ }

}]);