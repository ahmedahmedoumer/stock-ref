<template>
  <div class="main-content">
    <breadcumb :page="$t('Edit_Transaction')" :folder="$t('Banking')"/>
    <div v-if="isLoading" class="loading_page spinner spinner-primary mr-3"></div>

    <validation-observer ref="Edit_Transaction" v-if="!isLoading">
      <b-form @submit.prevent="Submit_Transaction">
        <b-row>
          <b-col lg="12" md="12" sm="12">
            <b-card>
              <b-row>
                <!-- Transaction Type -->
                <b-col lg="6" md="6" sm="12">
                  <validation-provider name="type" :rules="{ required: true}">
                    <b-form-group slot-scope="{ valid, errors }" :label="$t('Transaction_Type') + ' ' + '*'">
                      <v-select
                        :class="{'is-invalid': !!errors.length}"
                        :state="errors[0] ? false : (valid ? true : null)"
                        v-model="transaction.type"
                        :reduce="label => label.value"
                        :placeholder="$t('Choose_Type')"
                        :options="transactionTypes"
                        @input="onTypeChange"
                      />
                      <b-form-invalid-feedback>{{ errors[0] }}</b-form-invalid-feedback>
                    </b-form-group>
                  </validation-provider>
                </b-col>

                <!-- Transaction Date -->
                <b-col lg="6" md="6" sm="12">
                  <validation-provider name="transaction_date" :rules="{ required: true}" v-slot="validationContext">
                    <b-form-group :label="$t('Date') + ' ' + '*'">
                      <EthiopianDatePicker
                        :state="getValidationState(validationContext)"
                        aria-describedby="transaction_date-feedback"
                        v-model="transaction.transaction_date"
                        :placeholder="$t('Date')"
                      ></EthiopianDatePicker>
                      <b-form-invalid-feedback id="transaction_date-feedback">{{ validationContext.errors[0] }}</b-form-invalid-feedback>
                    </b-form-group>
                  </validation-provider>
                </b-col>

                <!-- Source Account -->
                <b-col lg="6" md="6" sm="12">
                  <validation-provider name="bank_account_id" :rules="{ required: true}">
                    <b-form-group slot-scope="{ valid, errors }" :label="$t('Account') + ' ' + '*'">
                      <v-select
                        :class="{'is-invalid': !!errors.length}"
                        :state="errors[0] ? false : (valid ? true : null)"
                        v-model="transaction.bank_account_id"
                        :reduce="label => label.value"
                        :placeholder="$t('Choose_Account')"
                        :options="bank_accounts.map(acc => ({label: acc.account_number + ' - ' + acc.account_name + ' (Balance: ' + formatNumber(acc.balance, 2) + ')', value: acc.id}))"
                        @input="onAccountChange"
                      />
                      <b-form-invalid-feedback>{{ errors[0] }}</b-form-invalid-feedback>
                      <small v-if="selectedAccount" class="text-muted">
                        {{$t('Current_Balance')}}: <strong>{{ formatNumber(selectedAccount.balance, 2) }}</strong>
                      </small>
                    </b-form-group>
                  </validation-provider>
                </b-col>

                <!-- Destination Account (for transfers) -->
                <b-col lg="6" md="6" sm="12" v-if="transaction.type === 'transfer'">
                  <validation-provider name="to_bank_account_id" :rules="transaction.type === 'transfer' ? { required: true} : {}">
                    <b-form-group slot-scope="{ valid, errors }" :label="$t('To_Account') + ' ' + '*'">
                      <v-select
                        :class="{'is-invalid': !!errors.length}"
                        :state="errors[0] ? false : (valid ? true : null)"
                        v-model="transaction.to_bank_account_id"
                        :reduce="label => label.value"
                        :placeholder="$t('Choose_Destination_Account')"
                        :options="destinationAccounts"
                      />
                      <b-form-invalid-feedback>{{ errors[0] }}</b-form-invalid-feedback>
                    </b-form-group>
                  </validation-provider>
                </b-col>

                <!-- Amount -->
                <b-col lg="6" md="6" sm="12">
                  <validation-provider
                    name="amount"
                    :rules="{ required: true, regex: /^\d*\.?\d*$/, min_value: 0.01}"
                    v-slot="validationContext"
                  >
                    <b-form-group :label="$t('Amount') + ' ' + '*'">
                      <b-form-input
                        type="number"
                        step="0.01"
                        :state="getValidationState(validationContext)"
                        v-model="transaction.amount"
                        :placeholder="$t('Amount')"
                      ></b-form-input>
                      <b-form-invalid-feedback>{{ validationContext.errors[0] }}</b-form-invalid-feedback>
                    </b-form-group>
                  </validation-provider>
                </b-col>

                <!-- Description -->
                <b-col lg="12" md="12" sm="12">
                  <b-form-group :label="$t('Description')">
                    <textarea
                      v-model="transaction.description"
                      rows="3"
                      class="form-control"
                      :placeholder="$t('Description')"
                    ></textarea>
                  </b-form-group>
                </b-col>

                <b-col md="12">
                  <b-form-group>
                    <b-button variant="primary" type="submit" :disabled="SubmitProcessing">{{$t('submit')}}</b-button>
                    <b-button variant="secondary" @click="goBack()" class="ml-2">{{$t('Cancel')}}</b-button>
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
import EthiopianDatePicker from '../../../../../components/common/EthiopianDatePicker.vue';

export default {
  metaInfo: {
    title: "Edit Transaction"
  },
  components: {
    EthiopianDatePicker
  },
  data() {
    return {
      isLoading: true,
      SubmitProcessing: false,
      bank_accounts: [],
      selectedAccount: null,
      transaction: {
        type: "",
        bank_account_id: "",
        to_bank_account_id: "",
        amount: "",
        transaction_date: "",
        description: ""
      },
      transactionTypes: [
        { label: this.$t('Deposit'), value: 'deposit' },
        { label: this.$t('Withdrawal'), value: 'withdrawal' },
        { label: this.$t('Transfer'), value: 'transfer' }
      ]
    };
  },

  computed: {
    destinationAccounts() {
      return this.bank_accounts
        .filter(acc => acc.id !== this.transaction.bank_account_id)
        .map(acc => ({
          label: acc.account_number + ' - ' + acc.account_name + ' (Balance: ' + this.formatNumber(acc.balance, 2) + ')',
          value: acc.id
        }));
    }
  },

  methods: {
    formatNumber(number, decimals) {
      return parseFloat(number).toFixed(decimals);
    },

    onTypeChange() {
      if (this.transaction.type !== 'transfer') {
        this.transaction.to_bank_account_id = "";
      }
    },

    onAccountChange() {
      this.selectedAccount = this.bank_accounts.find(acc => acc.id === this.transaction.bank_account_id);
    },

    Submit_Transaction() {
      this.$refs.Edit_Transaction.validate().then(success => {
        if (!success) {
          this.makeToast("danger", this.$t("Please_fill_the_form_correctly"), this.$t("Failed"));
        } else {
          this.Update_Transaction();
        }
      });
    },

    makeToast(variant, msg, title) {
      this.$root.$bvToast.toast(msg, {
        title: title,
        variant: variant,
        solid: true
      });
    },

    getValidationState({ dirty, validated, valid = null }) {
      return dirty || validated ? valid : null;
    },

    Update_Transaction() {
      this.SubmitProcessing = true;
      NProgress.start();
      axios
        .put("bank_transactions/" + this.$route.params.id, {
          transaction: this.transaction
        })
        .then(response => {
          NProgress.done();
          this.SubmitProcessing = false;
          this.goBack();
          this.makeToast("success", this.$t("Successfully_Updated"), this.$t("Success"));
        })
        .catch(error => {
          NProgress.done();
          let message = error.response?.data?.message || this.$t("InvalidData");
          this.makeToast("danger", message, this.$t("Failed"));
          this.SubmitProcessing = false;
        });
    },

    goBack() {
      // Go back to account detail page if we came from there
      if (this.$route.query.account_id) {
        this.$router.push({ name: "detail_bank_account", params: { id: this.$route.query.account_id } });
      } else {
        this.$router.push({ name: "banking_dashboard" });
      }
    },

    GetElements() {
      axios
        .get("bank_transactions/" + this.$route.params.id + "/edit")
        .then(response => {
          this.bank_accounts = response.data.bank_accounts;
          this.transaction = response.data.transaction;
          // Format date for EthiopianDatePicker
          if (this.transaction.transaction_date) {
            this.transaction.transaction_date = this.transaction.transaction_date.split('T')[0];
          }
          this.onAccountChange();
          this.isLoading = false;
        })
        .catch(response => {
          setTimeout(() => {
            this.isLoading = false;
          }, 500);
        });
    }
  },

  created() {
    this.GetElements();
  }
};
</script>

