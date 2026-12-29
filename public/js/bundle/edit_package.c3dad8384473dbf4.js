"use strict";
(self["webpackChunk"] = self["webpackChunk"] || []).push([["edit_package"],{

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./resources/src/views/app/pages/products/Edit_package.vue?vue&type=script&lang=js"
/*!*********************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./resources/src/views/app/pages/products/Edit_package.vue?vue&type=script&lang=js ***!
  \*********************************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var nprogress__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! nprogress */ "./node_modules/nprogress/nprogress.js");
/* harmony import */ var nprogress__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(nprogress__WEBPACK_IMPORTED_MODULE_0__);

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  metaInfo: {
    title: "Edit Package Recipe"
  },
  data: function data() {
    return {
      isLoading: true,
      SubmitProcessing: false,
      package_id: "",
      packages: [],
      products: [],
      recipes: []
    };
  },
  methods: {
    // Get available products for a specific recipe row (excluding already selected products)
    getAvailableProducts: function getAvailableProducts(currentIndex) {
      // Get all selected product IDs except the current row
      var selectedIds = this.recipes.map(function (recipe, index) {
        return index !== currentIndex ? recipe.product_id : null;
      }).filter(function (id) {
        return id !== null && id !== "";
      });

      // Filter out already selected products
      return this.products.filter(function (prod) {
        return !selectedIds.includes(prod.id);
      }).map(function (prod) {
        return {
          label: prod.name + ' (' + prod.code + ')',
          value: prod.id
        };
      });
    },
    //------------- Submit Validation Update Package
    Submit_Package: function Submit_Package() {
      var _this = this;
      this.$refs.Edit_Package.validate().then(function (success) {
        if (!success) {
          _this.makeToast("danger", _this.$t("Please_fill_the_form_correctly"), _this.$t("Failed"));
        } else {
          if (_this.recipes.length === 0) {
            _this.makeToast("warning", _this.$t("Please_add_at_least_one_recipe_product"), _this.$t("Warning"));
            return;
          }
          _this.Update_Package();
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
    //-------------- Get Elements
    GetElements: function GetElements() {
      var _this2 = this;
      axios.get("packages/create").then(function (response) {
        _this2.products = response.data.products;
        _this2.Get_Package_Data();
      })["catch"](function (response) {
        setTimeout(function () {
          _this2.isLoading = false;
        }, 500);
        _this2.makeToast("danger", _this2.$t("InvalidData"), _this2.$t("Failed"));
      });
    },
    //-------------- Get Package Data
    Get_Package_Data: function Get_Package_Data() {
      var _this3 = this;
      axios.get("packages/" + this.$route.params.id).then(function (response) {
        _this3.package_id = response.data["package"].id;
        _this3.packages = [response.data["package"]];
        _this3.recipes = response.data.recipes.map(function (recipe) {
          return {
            product_id: recipe.product_id,
            quantity: recipe.quantity
          };
        });
        _this3.isLoading = false;
      })["catch"](function (response) {
        setTimeout(function () {
          _this3.isLoading = false;
        }, 500);
        _this3.makeToast("danger", _this3.$t("InvalidData"), _this3.$t("Failed"));
      });
    },
    //-------------- Add Recipe
    Add_Recipe: function Add_Recipe() {
      this.recipes.push({
        product_id: "",
        quantity: 1
      });
    },
    //-------------- Remove Recipe
    Remove_Recipe: function Remove_Recipe(index) {
      this.recipes.splice(index, 1);
    },
    //------------------------------ Update Package Recipe ------------------------------\\
    Update_Package: function Update_Package() {
      var _this4 = this;
      nprogress__WEBPACK_IMPORTED_MODULE_0___default().start();
      nprogress__WEBPACK_IMPORTED_MODULE_0___default().set(0.1);
      var self = this;
      self.SubmitProcessing = true;
      axios.put("packages/" + self.$route.params.id, {
        recipes: self.recipes
      }).then(function (response) {
        nprogress__WEBPACK_IMPORTED_MODULE_0___default().done();
        self.SubmitProcessing = false;
        _this4.$router.push({
          name: "index_packages"
        });
        _this4.makeToast("success", _this4.$t("Successfully_Updated"), _this4.$t("Success"));
      })["catch"](function (error) {
        nprogress__WEBPACK_IMPORTED_MODULE_0___default().done();
        _this4.makeToast("danger", _this4.$t("InvalidData"), _this4.$t("Failed"));
        self.SubmitProcessing = false;
      });
    }
  },
  created: function created() {
    this.GetElements();
  }
});

/***/ },

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./resources/src/views/app/pages/products/Edit_package.vue?vue&type=template&id=72971922"
/*!********************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./resources/src/views/app/pages/products/Edit_package.vue?vue&type=template&id=72971922 ***!
  \********************************************************************************************************************************************************************************************************************************************************************************************************/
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
      page: _vm.$t("EditPackage"),
      folder: _vm.$t("Products")
    }
  }), _vm._v(" "), _vm.isLoading ? _c("div", {
    staticClass: "loading_page spinner spinner-primary mr-3"
  }) : _vm._e(), _vm._v(" "), !_vm.isLoading ? _c("validation-observer", {
    ref: "Edit_Package"
  }, [_c("b-form", {
    on: {
      submit: function submit($event) {
        $event.preventDefault();
        return _vm.Submit_Package.apply(null, arguments);
      }
    }
  }, [_c("b-row", [_c("b-col", {
    staticClass: "mb-2",
    attrs: {
      md: "12"
    }
  }, [_c("b-card", [_c("b-row", [_c("b-col", {
    staticClass: "mb-2",
    attrs: {
      md: "6"
    }
  }, [_c("validation-provider", {
    attrs: {
      name: "Package",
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
            label: _vm.$t("Package") + " " + "*"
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
            placeholder: _vm.$t("Choose_Package"),
            options: _vm.packages.map(function (pkg) {
              return {
                label: pkg.name + " (" + pkg.code + ")",
                value: pkg.id
              };
            }),
            disabled: true
          },
          model: {
            value: _vm.package_id,
            callback: function callback($$v) {
              _vm.package_id = $$v;
            },
            expression: "package_id"
          }
        }), _vm._v(" "), _c("b-form-invalid-feedback", [_vm._v(_vm._s(errors[0]))])], 1);
      }
    }], null, false, 2097144505)
  })], 1)], 1), _vm._v(" "), _c("b-row", {
    staticClass: "mt-3"
  }, [_c("b-col", {
    attrs: {
      md: "10"
    }
  }, [_c("h5", [_vm._v(_vm._s(_vm.$t("RecipeProducts")))]), _vm._v(" "), _c("b-button", {
    staticClass: "mb-3",
    attrs: {
      variant: "primary",
      size: "sm"
    },
    on: {
      click: _vm.Add_Recipe
    }
  }, [_c("i", {
    staticClass: "i-Add"
  })])], 1)], 1), _vm._v(" "), _c("b-row", [_c("b-col", {
    attrs: {
      md: "10"
    }
  }, [_c("table", {
    staticClass: "table table-bordered",
    staticStyle: {
      "max-width": "100%"
    }
  }, [_c("thead", [_c("tr", [_c("th", [_vm._v(_vm._s(_vm.$t("Product")))]), _vm._v(" "), _c("th", [_vm._v(_vm._s(_vm.$t("Quantity")))]), _vm._v(" "), _c("th", [_vm._v(_vm._s(_vm.$t("Action")))])])]), _vm._v(" "), _c("tbody", [_vm._l(_vm.recipes, function (recipe, index) {
    return _c("tr", {
      key: index
    }, [_c("td", [_c("v-select", {
      attrs: {
        reduce: function reduce(label) {
          return label.value;
        },
        placeholder: _vm.$t("Choose_Product"),
        options: _vm.getAvailableProducts(index)
      },
      model: {
        value: recipe.product_id,
        callback: function callback($$v) {
          _vm.$set(recipe, "product_id", $$v);
        },
        expression: "recipe.product_id"
      }
    })], 1), _vm._v(" "), _c("td", [_c("b-form-input", {
      attrs: {
        type: "number",
        step: "0.01",
        min: "0.01",
        placeholder: _vm.$t("Quantity")
      },
      model: {
        value: recipe.quantity,
        callback: function callback($$v) {
          _vm.$set(recipe, "quantity", _vm._n($$v));
        },
        expression: "recipe.quantity"
      }
    })], 1), _vm._v(" "), _c("td", [_c("b-button", {
      directives: [{
        name: "b-tooltip",
        rawName: "v-b-tooltip.hover",
        modifiers: {
          hover: true
        }
      }],
      attrs: {
        variant: "danger",
        size: "sm",
        title: _vm.$t("Delete")
      },
      on: {
        click: function click($event) {
          return _vm.Remove_Recipe(index);
        }
      }
    }, [_c("i", {
      staticClass: "i-Close"
    })])], 1)]);
  }), _vm._v(" "), _vm.recipes.length === 0 ? _c("tr", [_c("td", {
    staticClass: "text-center",
    attrs: {
      colspan: "3"
    }
  }, [_vm._v(_vm._s(_vm.$t("NoRecipeProducts")))])]) : _vm._e()], 2)])])], 1)], 1)], 1), _vm._v(" "), _c("b-col", {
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
  }, [_vm._v("\n            " + _vm._s(_vm.$t("submit")) + "\n          ")]), _vm._v(" "), _vm.SubmitProcessing ? _vm._m(0) : _vm._e()], 1)], 1)], 1)], 1) : _vm._e()], 1);
};
var staticRenderFns = [function () {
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

/***/ "./resources/src/views/app/pages/products/Edit_package.vue"
/*!*****************************************************************!*\
  !*** ./resources/src/views/app/pages/products/Edit_package.vue ***!
  \*****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _Edit_package_vue_vue_type_template_id_72971922__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Edit_package.vue?vue&type=template&id=72971922 */ "./resources/src/views/app/pages/products/Edit_package.vue?vue&type=template&id=72971922");
/* harmony import */ var _Edit_package_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Edit_package.vue?vue&type=script&lang=js */ "./resources/src/views/app/pages/products/Edit_package.vue?vue&type=script&lang=js");
/* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../../../../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");





/* normalize component */
;
var component = (0,_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _Edit_package_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  _Edit_package_vue_vue_type_template_id_72971922__WEBPACK_IMPORTED_MODULE_0__.render,
  _Edit_package_vue_vue_type_template_id_72971922__WEBPACK_IMPORTED_MODULE_0__.staticRenderFns,
  false,
  null,
  null,
  null
  
)

/* hot reload */
if (false) // removed by dead control flow
{ var api; }
component.options.__file = "resources/src/views/app/pages/products/Edit_package.vue"
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (component.exports);

/***/ },

/***/ "./resources/src/views/app/pages/products/Edit_package.vue?vue&type=script&lang=js"
/*!*****************************************************************************************!*\
  !*** ./resources/src/views/app/pages/products/Edit_package.vue?vue&type=script&lang=js ***!
  \*****************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Edit_package_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../../../../node_modules/vue-loader/lib/index.js??vue-loader-options!./Edit_package.vue?vue&type=script&lang=js */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./resources/src/views/app/pages/products/Edit_package.vue?vue&type=script&lang=js");
 /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Edit_package_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ },

/***/ "./resources/src/views/app/pages/products/Edit_package.vue?vue&type=template&id=72971922"
/*!***********************************************************************************************!*\
  !*** ./resources/src/views/app/pages/products/Edit_package.vue?vue&type=template&id=72971922 ***!
  \***********************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   render: () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_Edit_package_vue_vue_type_template_id_72971922__WEBPACK_IMPORTED_MODULE_0__.render),
/* harmony export */   staticRenderFns: () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_Edit_package_vue_vue_type_template_id_72971922__WEBPACK_IMPORTED_MODULE_0__.staticRenderFns)
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_Edit_package_vue_vue_type_template_id_72971922__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../../../../node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!../../../../../../node_modules/vue-loader/lib/index.js??vue-loader-options!./Edit_package.vue?vue&type=template&id=72971922 */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./resources/src/views/app/pages/products/Edit_package.vue?vue&type=template&id=72971922");


/***/ }

}]);