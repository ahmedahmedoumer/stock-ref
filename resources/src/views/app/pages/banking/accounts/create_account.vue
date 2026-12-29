<template>
  <div class="main-content">
    <breadcumb :page="$t('Create_Bank_Account')" :folder="$t('Banking')"/>
    <div v-if="isLoading" class="loading_page spinner spinner-primary mr-3"></div>

    <validation-observer ref="Create_Account" v-if="!isLoading">
      <b-form @submit.prevent="Submit_Account">
        <b-row>
          <b-col lg="12" md="12" sm="12">
            <b-card>
              <b-row>
                <!-- Account Number -->
                <b-col lg="6" md="6" sm="12">
                  <validation-provider
                    name="account_number"
                    :rules="{ required: true}"
                    v-slot="validationContext"
                  >
                    <b-form-group :label="$t('Account_Number') + ' ' + '*'">
                      <b-form-input
                        :state="getValidationState(validationContext)"
                        aria-describedby="account_number-feedback"
                        v-model="bank_account.account_number"
                        :placeholder="$t('Account_Number')"
                      ></b-form-input>
                      <b-form-invalid-feedback
                        id="account_number-feedback"
                      >{{ validationContext.errors[0] }}</b-form-invalid-feedback>
                    </b-form-group>
                  </validation-provider>
                </b-col>

                <!-- Account Name -->
                <b-col lg="6" md="6" sm="12">
                  <validation-provider
                    name="account_name"
                    :rules="{ required: true}"
                    v-slot="validationContext"
                  >
                    <b-form-group :label="$t('Account_Name') + ' ' + '*'">
                      <b-form-input
                        :state="getValidationState(validationContext)"
                        aria-describedby="account_name-feedback"
                        v-model="bank_account.account_name"
                        :placeholder="$t('Account_Name')"
                      ></b-form-input>
                      <b-form-invalid-feedback
                        id="account_name-feedback"
                      >{{ validationContext.errors[0] }}</b-form-invalid-feedback>
                    </b-form-group>
                  </validation-provider>
                </b-col>

                <!-- Bank Name -->
                <b-col lg="6" md="6" sm="12">
                  <b-form-group :label="$t('Bank_Name')">
                    <v-select
                      v-model="bank_account.bank_name"
                      :reduce="bank => bank.value"
                      label="label"
                      :placeholder="$t('Select_Bank')"
                      :options="ethiopianBanks"
                    />
                  </b-form-group>
                </b-col>

                <!-- Branch Name -->
                <b-col lg="6" md="6" sm="12">
                  <b-form-group :label="$t('Branch_Name')">
                    <b-form-input
                      v-model="bank_account.branch_name"
                      :placeholder="$t('Branch_Name')"
                    ></b-form-input>
                  </b-form-group>
                </b-col>

                <!-- User -->
                <b-col lg="6" md="6" sm="12">
                  <validation-provider name="user" :rules="{ required: true}">
                    <b-form-group slot-scope="{ valid, errors }" :label="$t('User') + ' ' + '*'">
                      <v-select
                        :class="{'is-invalid': !!errors.length}"
                        :state="errors[0] ? false : (valid ? true : null)"
                        v-model="bank_account.user_id"
                        :reduce="label => label.value"
                        :placeholder="$t('Choose_User')"
                        :options="users.map(users => ({label: users.username + ' (' + users.email + ')', value: users.id}))"
                      />
                      <b-form-invalid-feedback>{{ errors[0] }}</b-form-invalid-feedback>
                    </b-form-group>
                  </validation-provider>
                </b-col>

                <!-- Initial Balance -->
                <b-col lg="6" md="6" sm="12">
                  <b-form-group :label="$t('Initial_Balance')">
                    <b-form-input
                      type="number"
                      step="0.01"
                      v-model="bank_account.balance"
                      :placeholder="$t('Initial_Balance')"
                    ></b-form-input>
                  </b-form-group>
                </b-col>

                <!-- Notes -->
                <b-col lg="12" md="12" sm="12">
                  <b-form-group :label="$t('Notes')">
                    <textarea
                      v-model="bank_account.notes"
                      rows="4"
                      class="form-control"
                      :placeholder="$t('Notes')"
                    ></textarea>
                  </b-form-group>
                </b-col>

                <!-- Is Active -->
                <b-col lg="12" md="12" sm="12">
                  <b-form-group>
                    <label class="checkbox checkbox-primary">
                      <input type="checkbox" v-model="bank_account.is_active">
                      <span class="checkmark"></span>
                      {{$t('Active')}}
                    </label>
                  </b-form-group>
                </b-col>

                <b-col md="12">
                  <b-form-group>
                    <b-button variant="primary" type="submit" :disabled="SubmitProcessing">{{$t('submit')}}</b-button>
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

export default {
  metaInfo: {
    title: "Create Bank Account"
  },
  data() {
    return {
      isLoading: true,
      SubmitProcessing: false,
      users: [],
      ethiopianBanks: [
        { label: "Commercial Bank of Ethiopia", value: "Commercial Bank of Ethiopia" },
        { label: "Dashen Bank", value: "Dashen Bank" },
        { label: "Awash Bank", value: "Awash Bank" },
        { label: "Bank of Abyssinia", value: "Bank of Abyssinia" },
        { label: "Nib International Bank", value: "Nib International Bank" },
        { label: "Cooperative Bank of Oromia", value: "Cooperative Bank of Oromia" },
        { label: "Wegagen Bank", value: "Wegagen Bank" },
        { label: "United Bank", value: "United Bank" },
        { label: "Zemen Bank", value: "Zemen Bank" },
        { label: "Lion International Bank", value: "Lion International Bank" },
        { label: "Oromia International Bank", value: "Oromia International Bank" },
        { label: "Berhan International Bank", value: "Berhan International Bank" },
        { label: "Addis International Bank", value: "Addis International Bank" },
        { label: "Enat Bank", value: "Enat Bank" },
        { label: "Abay Bank", value: "Abay Bank" },
        { label: "Debub Global Bank", value: "Debub Global Bank" },
        { label: "Bunna International Bank", value: "Bunna International Bank" },
        { label: "ZamZam Bank", value: "ZamZam Bank" },
        { label: "Siinqee Bank", value: "Siinqee Bank" },
        { label: "Goh Betoch Bank", value: "Goh Betoch Bank" },
        { label: "Hijra Bank", value: "Hijra Bank" },
        { label: "Amhara Bank", value: "Amhara Bank" },
        { label: "Ahadu Bank", value: "Ahadu Bank" },
        { label: "Tsehay Bank", value: "Tsehay Bank" },
        { label: "Shabelle Bank", value: "Shabelle Bank" },
        { label: "M-Pesa", value: "M-Pesa" },
        { label: "M-Birr", value: "M-Birr" },
        { label: "Other", value: "Other" }
      ],
      bank_account: {
        account_number: "",
        account_name: "",
        bank_name: null,
        branch_name: "",
        user_id: "",
        balance: 0,
        notes: "",
        is_active: true
      }
    };
  },

  methods: {
    Submit_Account() {
      this.$refs.Create_Account.validate().then(success => {
        if (!success) {
          this.makeToast(
            "danger",
            this.$t("Please_fill_the_form_correctly"),
            this.$t("Failed")
          );
        } else {
          this.Create_Account();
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

    Create_Account() {
      this.SubmitProcessing = true;
      NProgress.start();
      NProgress.set(0.1);
      
      // Prepare data - convert null to empty string for bank_name
      const accountData = {
        ...this.bank_account,
        bank_name: this.bank_account.bank_name || ""
      };
      
      axios
        .post("bank_accounts", {
          bank_account: accountData
        })
        .then(response => {
          NProgress.done();
          this.SubmitProcessing = false;
          this.$router.push({
            name: "banking_dashboard"
          });
          this.makeToast(
            "success",
            this.$t("Successfully_Created"),
            this.$t("Success")
          );
        })
        .catch(error => {
          NProgress.done();
          this.SubmitProcessing = false;
          let message = error.response?.data?.message || this.$t("InvalidData");
          if (error.response?.data?.errors) {
            const errors = error.response.data.errors;
            const errorMessages = Object.keys(errors).map(key => errors[key].join(", ")).join("; ");
            message = errorMessages || message;
          }
          this.makeToast("danger", message, this.$t("Failed"));
          console.error("Error creating bank account:", error);
        });
    },

    GetElements() {
      axios
        .get("bank_accounts/create")
        .then(response => {
          this.users = response.data.users;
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

