<template>
  <div class="main-content">
    <breadcumb :page="$t('Create_Expense')" :folder="$t('Expenses')"/>
    <div v-if="isLoading" class="loading_page spinner spinner-primary mr-3"></div>

    <validation-observer ref="Create_Expense" v-if="!isLoading">
      <b-form @submit.prevent="Submit_Expense">
        <b-row>
          <b-col lg="12" md="12" sm="12">
            <b-card>
              <b-row>
                <b-col lg="4" md="6" sm="12">
                  <validation-provider name="Expense type" :rules="{ required: true}">
                    <b-form-group slot-scope="{ valid, errors }" label="Expense type *">
                      <v-select
                        :class="{'is-invalid': !!errors.length}"
                        :state="errors[0] ? false : (valid ? true : null)"
                        v-model="expense.expense_type"
                        :reduce="option => option.value"
                        :options="[
                          {label: 'Fixed (one day)', value: 'fixed'},
                          {label: 'Date range', value: 'range'}
                        ]"
                      />
                      <b-form-invalid-feedback>{{ errors[0] }}</b-form-invalid-feedback>
                      <small class="text-muted" v-if="expense.expense_type === 'range'">
                        The amount is divided evenly across the days in the range. Profit includes only the days inside the report period.
                      </small>
                      <small class="text-muted" v-else>
                        The full amount counts on this one day.
                      </small>
                    </b-form-group>
                  </validation-provider>
                </b-col>

                <!-- date  -->
                <b-col lg="4" md="6" sm="12">
                  <validation-provider
                    name="date"
                    :rules="{ required: true}"
                    v-slot="validationContext"
                  >
                    <b-form-group :label="(expense.expense_type === 'range' ? 'Start date' : $t('date')) + ' *'">
                      <EthiopianDatePicker
                        :state="getValidationState(validationContext)"
                        aria-describedby="date-feedback"
                        v-model="expense.date"
                        :placeholder="$t('date')"
                      ></EthiopianDatePicker>
                      <b-form-invalid-feedback
                        id="OrderTax-feedback"
                      >{{ validationContext.errors[0] }}</b-form-invalid-feedback>
                    </b-form-group>
                  </validation-provider>
                </b-col>

                <b-col lg="4" md="6" sm="12" v-if="expense.expense_type === 'range'">
                  <validation-provider
                    name="End date"
                    :rules="{ required: true}"
                    v-slot="validationContext"
                  >
                    <b-form-group label="End date *">
                      <EthiopianDatePicker
                        :state="getValidationState(validationContext)"
                        aria-describedby="end-date-feedback"
                        v-model="expense.end_date"
                        placeholder="End date"
                      ></EthiopianDatePicker>
                      <b-form-invalid-feedback id="end-date-feedback">{{ validationContext.errors[0] }}</b-form-invalid-feedback>
                    </b-form-group>
                  </validation-provider>
                </b-col>

                <!-- warehouse -->
                <b-col lg="4" md="6" sm="12">
                  <validation-provider name="warehouse" :rules="{ required: true}">
                    <b-form-group slot-scope="{ valid, errors }" :label="$t('warehouse') + ' ' + '*'">
                      <v-select
                        :class="{'is-invalid': !!errors.length}"
                        :state="errors[0] ? false : (valid ? true : null)"
                        v-model="expense.warehouse_id"
                        :reduce="label => label.value"
                        :placeholder="$t('Choose_Warehouse')"
                        :options="warehouses.map(warehouses => ({label: warehouses.name, value: warehouses.id}))"
                      />
                      <b-form-invalid-feedback>{{ errors[0] }}</b-form-invalid-feedback>
                    </b-form-group>
                  </validation-provider>
                </b-col>

                <!-- Expense_Category  -->
                <b-col lg="4" md="6" sm="12">
                  <validation-provider name="category" :rules="{ required: true}">
                    <b-form-group slot-scope="{ valid, errors }" :label="$t('Expense_Category') + ' ' + '*'">
                      <v-select
                        :class="{'is-invalid': !!errors.length}"
                        :state="errors[0] ? false : (valid ? true : null)"
                        v-model="expense.category_id"
                        :reduce="label => label.value"
                        :placeholder="$t('Choose_Category')"
                        :options="expense_Category.map(expense_Category => 
                        ({label: expense_Category.name, value: expense_Category.id}))"
                      />
                      <b-form-invalid-feedback>{{ errors[0] }}</b-form-invalid-feedback>
                    </b-form-group>
                  </validation-provider>
                </b-col>

                <!-- Amount  -->
                <b-col lg="4" md="4" sm="12">
                  <validation-provider
                    name="Amount"
                    :rules="{ required: true , regex: /^\d*\.?\d*$/}"
                    v-slot="validationContext"
                  >
                    <b-form-group :label="$t('Amount') + ' ' + '*'">
                      <b-form-input
                        :state="getValidationState(validationContext)"
                        aria-describedby="Amount-feedback"
                        :placeholder="$t('Amount')"
                        v-model="expense.amount"
                      ></b-form-input>
                      <b-form-invalid-feedback
                        id="Amount-feedback"
                      >{{ validationContext.errors[0] }}</b-form-invalid-feedback>
                    </b-form-group>
                  </validation-provider>
                </b-col>

                <!-- Payment Method -->
                <b-col lg="4" md="6" sm="12">
                  <validation-provider name="Payment Method" :rules="{ required: true}">
                    <b-form-group slot-scope="{ valid, errors }" :label="$t('Payment_Method') + ' ' + '*'">
                      <v-select
                        :class="{'is-invalid': !!errors.length}"
                        :state="errors[0] ? false : (valid ? true : null)"
                        v-model="expense.payment_method"
                        :reduce="label => label.value"
                        :placeholder="$t('Choose_Payment_Method')"
                        :options="paymentOptions"
                      />
                      <b-form-invalid-feedback>{{ errors[0] }}</b-form-invalid-feedback>
                    </b-form-group>
                  </validation-provider>
                </b-col>

                <!-- Bank Account (only show if bank transfer is selected) -->
                <b-col lg="4" md="6" sm="12" v-if="expense.payment_method === 'bank transfer'">
                  <validation-provider name="Bank Account" :rules="{ required: expense.payment_method === 'bank transfer' }">
                    <b-form-group slot-scope="{ valid, errors }" :label="$t('Bank_Account') + ' ' + '*'">
                      <v-select
                        :class="{'is-invalid': !!errors.length}"
                        :state="errors[0] ? false : (valid ? true : null)"
                        v-model="expense.bank_account_id"
                        :reduce="label => label.value"
                        :placeholder="$t('Choose_Bank_Account')"
                        :options="bank_accounts.map(account => ({
                          label: account.account_name + ' (' + account.account_number + ') - Balance: ' + parseFloat(account.balance).toFixed(2),
                          value: account.id
                        }))"
                      />
                      <b-form-invalid-feedback>{{ errors[0] }}</b-form-invalid-feedback>
                    </b-form-group>
                  </validation-provider>
                </b-col>

                <!-- Receipt Upload (only show if bank transfer is selected) -->
                <b-col lg="4" md="6" sm="12" v-if="expense.payment_method === 'bank transfer'">
                  <b-form-group :label="$t('Receipt') + ' (' + $t('Optional') + ')'">
                    <b-form-file
                      v-model="receipt_file"
                      :placeholder="$t('Choose_file')"
                      drop-placeholder="Drop file here..."
                      accept="image/*,.pdf"
                      :browse-text="$t('Browse')"
                    ></b-form-file>
                    <small class="form-text text-muted">{{$t('Max_file_size')}}: 1MB. {{$t('Allowed_types')}}: JPEG, JPG, PNG, GIF, WEBP, PDF</small>
                  </b-form-group>
                </b-col>

                <!-- Details -->
                <b-col lg="12" md="12" sm="12">
                  <validation-provider name="Details" :rules="{ required: true}">
                    <b-form-group slot-scope="{ valid, errors }" :label="$t('Details') + ' ' + '*'">
                      <textarea
                        :class="{'is-invalid': !!errors.length}"
                        :state="errors[0] ? false : (valid ? true : null)"
                        v-model="expense.details"
                        rows="4"
                        class="form-control"
                        :placeholder="$t('Afewwords')"
                      ></textarea>
                      <b-form-invalid-feedback>{{ errors[0] }}</b-form-invalid-feedback>
                    </b-form-group>
                  </validation-provider>
                </b-col>

                <b-col md="12">
                  <b-form-group>
                    <b-button variant="primary" type="submit"  :disabled="SubmitProcessing">{{$t('submit')}}</b-button>
                      <div v-once class="typo__p" v-if="SubmitProcessing">
                        <div class="spinner sm spinner-primary mt-3"></div>
                      </div>
                  </b-form-group>
                </b-col>

              </b-row>
            </b-card>
          </b-col>
        </b-row>
      </b-form>
    </validation-observer>
  </div>
</template>

<script>
import NProgress from "nprogress";
import EthiopianDatePicker from '../../../../components/common/EthiopianDatePicker.vue';

export default {
  metaInfo: {
    title: "Create Expense"
  },
  components: {
    EthiopianDatePicker
  },
  data() {
    return {
      isLoading: true,
      SubmitProcessing:false,
      warehouses: [],
      expense_Category: [],
      bank_accounts: [],
      isBankAllowed: false,
      receipt_file: null,
      expense: {
        date: new Date().toISOString().slice(0, 10),
        end_date: "",
        expense_type: "fixed",
        warehouse_id: "",
        category_id: "",
        details: "",
        amount: "",
        payment_method: "cash",
        bank_account_id: null
      }
    };
  },
  computed: {
    paymentOptions() {
      const options = [{label: this.$t('Cash'), value: 'cash'}];
      // Only add bank transfer if isBankAllowed is explicitly true/1
      if (this.isBankAllowed === true || this.isBankAllowed === 1 || this.isBankAllowed === '1') {
        options.push({label: this.$t('Bank_Transfer'), value: 'bank transfer'});
      }
      return options;
    }
  },
  methods: {
    //------------- Submit Validation Create Expense
    Submit_Expense() {
      this.$refs.Create_Expense.validate().then(success => {
        if (!success) {
          this.makeToast(
            "danger",
            this.$t("Please_fill_the_form_correctly"),
            this.$t("Failed")
          );
        } else {
          this.Create_Expense();
        }
      });
    },

    //------ Toast
    makeToast(variant, msg, title) {
      this.$root.$bvToast.toast(msg, {
        title: title,
        variant: variant,
        solid: true
      });
    },

    //------ Validation State
    getValidationState({ dirty, validated, valid = null }) {
      return dirty || validated ? valid : null;
    },

    // ---------------------------Create Expense
    Create_Expense() {
      this.SubmitProcessing = true;
      // Start the progress bar.
      NProgress.start();
      NProgress.set(0.1);
      
      // Create FormData for file upload
      const formData = new FormData();
      formData.append('expense[date]', this.expense.date);
      formData.append('expense[expense_type]', this.expense.expense_type || 'fixed');
      if (this.expense.expense_type === 'range' && this.expense.end_date) {
        formData.append('expense[end_date]', this.expense.end_date);
      }
      formData.append('expense[warehouse_id]', this.expense.warehouse_id);
      formData.append('expense[category_id]', this.expense.category_id);
      formData.append('expense[details]', this.expense.details);
      formData.append('expense[amount]', this.expense.amount);
      formData.append('expense[payment_method]', this.expense.payment_method);
      
      if (this.expense.payment_method === 'bank transfer' && this.expense.bank_account_id) {
        formData.append('expense[bank_account_id]', this.expense.bank_account_id);
      }
      
      if (this.receipt_file) {
        formData.append('receipt_file', this.receipt_file);
      }
      
      axios
        .post("expenses", formData, {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        })
        .then(response => {
          // Complete the animation of theprogress bar.
          NProgress.done();
          this.SubmitProcessing = false;
          this.$router.push({
            name: "index_expense"
          });
          this.makeToast(
            "success",
            this.$t("Successfully_Created"),
            this.$t("Success")
          );
        })
        .catch(error => {
          // Complete the animation of theprogress bar.
          NProgress.done();
          const errorMessage = error.response?.data?.message || this.$t("InvalidData");
          this.makeToast("danger", errorMessage, this.$t("Failed"));
          this.SubmitProcessing = false;
        });
    },

    //---------------------------------- Get SETTINGS ----------------\\
    Get_Settings() {
      return axios
        .get("get_Settings_data")
        .then(response => {
          if (response.data && response.data.settings) {
            const isBankAllowed = response.data.settings.is_bank_allowed;
            this.isBankAllowed = (isBankAllowed == 1 || isBankAllowed === true || isBankAllowed === '1') ? true : false;
          } else {
            this.isBankAllowed = false;
          }
        })
        .catch(error => {
          console.error('Error fetching settings:', error);
          this.isBankAllowed = false;
        });
    },
    //---------------------------------------Get Expense Elements ------------------------------\\
    GetElements() {
      axios
        .get("expenses/create")
        .then(response => {
          this.expense_Category = response.data.Expenses_category;
          this.warehouses = response.data.warehouses;
          if (this.isBankAllowed) {
            this.bank_accounts = response.data.bank_accounts || [];
          } else {
            this.bank_accounts = [];
          }
          this.isLoading = false;
        })
        .catch(response => {
          setTimeout(() => {
            this.isLoading = false;
          }, 500);
        });
    }
  },

  //----------------------------- Created function-------------------
  created() {
    this.Get_Settings().then(() => {
      this.GetElements();
    });
  }
};
</script>

<style scoped>
/* Ensure consistent font sizes across all form elements */
::v-deep .form-group label {
  font-size: 0.875rem;
  font-weight: 500;
  margin-bottom: 0.5rem;
}

::v-deep .form-control,
::v-deep .form-control::placeholder,
::v-deep input[type="text"],
::v-deep input[type="number"],
::v-deep textarea,
::v-deep textarea::placeholder,
::v-deep .form-control:focus::placeholder {
  font-size: 0.875rem;
}

/* Bootstrap Vue form inputs */
::v-deep .form-control input,
::v-deep input.form-control {
  font-size: 0.875rem;
}

/* v-select components */
::v-deep .v-select .vs__search,
::v-deep .v-select .vs__search::placeholder,
::v-deep .v-select .vs__dropdown-toggle,
::v-deep .v-select .vs__selected,
::v-deep .v-select .vs__dropdown-option {
  font-size: 0.875rem;
}

/* File input */
::v-deep .custom-file-label,
::v-deep .custom-file-label::after,
::v-deep .custom-file-input {
  font-size: 0.875rem;
}

/* Helper text */
::v-deep .form-text,
::v-deep small.form-text {
  font-size: 0.8125rem;
}

/* Error messages */
::v-deep .invalid-feedback,
::v-deep .form-control-feedback {
  font-size: 0.8125rem;
}

/* Date picker component */
::v-deep .datepicker input,
::v-deep .datepicker input::placeholder {
  font-size: 0.875rem;
}
</style>
