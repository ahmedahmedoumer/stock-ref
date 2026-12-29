<template>
  <div class="main-content">
    <breadcumb :page="$t('Banking')" :folder="$t('Banking')"/>

    <div v-if="isLoading" class="loading_page spinner spinner-primary mr-3"></div>
    <div v-else>
      <!-- Statistics Cards -->
      <b-row class="mb-4">
        <b-col lg="3" md="6" sm="12">
          <b-card class="card-icon-bg card-icon-bg-primary o-hidden mb-30 text-center">
            <i class="i-Credit-Card text-primary"></i>
            <div class="content">
              <p class="text-muted mt-2 mb-0">{{$t('Total_Accounts')}}</p>
              <p class="text-primary text-24 line-height-1 mb-2">{{ statistics.total_accounts || 0 }}</p>
            </div>
          </b-card>
        </b-col>

        <b-col lg="3" md="6" sm="12">
          <b-card class="card-icon-bg card-icon-bg-success o-hidden mb-30 text-center">
            <i class="i-File-Clipboard-File--Text text-success"></i>
            <div class="content">
              <p class="text-muted mt-2 mb-0">{{$t('Total_Transactions')}}</p>
              <p class="text-success text-24 line-height-1 mb-2">{{ statistics.total_transactions || 0 }}</p>
            </div>
          </b-card>
        </b-col>

        <b-col lg="3" md="6" sm="12">
          <b-card class="card-icon-bg card-icon-bg-info o-hidden mb-30 text-center">
            <i class="i-Arrow-Right text-info"></i>
            <div class="content">
              <p class="text-muted mt-2 mb-0">{{$t('Total_Transfers')}}</p>
              <p class="text-info text-24 line-height-1 mb-2">{{ statistics.total_transfers || 0 }}</p>
            </div>
          </b-card>
        </b-col>

        <b-col lg="3" md="6" sm="12">
          <b-card class="card-icon-bg card-icon-bg-warning o-hidden mb-30 text-center">
            <i class="i-Down text-warning"></i>
            <div class="content">
              <p class="text-muted mt-2 mb-0">{{$t('Total_Withdrawals')}}</p>
              <p class="text-warning text-24 line-height-1 mb-2">{{ statistics.total_withdrawals || 0 }}</p>
            </div>
          </b-card>
        </b-col>
      </b-row>

      <!-- Action Buttons -->
      <b-row class="mb-4">
        <b-col md="12">
          <b-card>
            <b-row class="text-center">
              <b-col md="4" sm="12" class="mb-2">
                <b-button
                  variant="success"
                  size="lg"
                  block
                  @click="openTransactionModal('deposit')"
                  v-if="currentUserPermissions && currentUserPermissions.includes('bank_transaction_add')"
                >
                  <i class="i-Down-3 mr-2"></i>
                  {{$t('Deposit')}}
                </b-button>
              </b-col>
              <b-col md="4" sm="12" class="mb-2">
                <b-button
                  variant="danger"
                  size="lg"
                  block
                  @click="openTransactionModal('withdrawal')"
                  v-if="currentUserPermissions && currentUserPermissions.includes('bank_transaction_add')"
                >
                  <i class="i-Up-3 mr-2"></i>
                  {{$t('Withdrawal')}}
                </b-button>
              </b-col>
              <b-col md="4" sm="12" class="mb-2">
                <b-button
                  variant="info"
                  size="lg"
                  block
                  @click="openTransactionModal('transfer')"
                  v-if="currentUserPermissions && currentUserPermissions.includes('bank_transaction_add')"
                >
                  <i class="i-Arrow-Right mr-2"></i>
                  {{$t('Transfer')}}
                </b-button>
              </b-col>
            </b-row>
          </b-card>
        </b-col>
      </b-row>

      <!-- Bank Accounts List -->
      <b-card>
        <div slot="header" class="d-flex justify-content-between align-items-center">
          <h5 class="mb-0">{{$t('Bank_Accounts')}}</h5>
          <div>
            <b-button variant="outline-info ripple m-1" size="sm" v-b-toggle.sidebar-right>
              <i class="i-Filter-2"></i>
              {{ $t("Filter") }}
            </b-button>
            <b-button @click="Accounts_PDF()" size="sm" variant="outline-success ripple m-1">
              <i class="i-File-Copy"></i> PDF
            </b-button>
            <router-link
              class="btn-sm btn btn-primary ripple btn-icon m-1"
              v-if="currentUserPermissions && currentUserPermissions.includes('bank_account_add')"
              to="/app/banking/accounts/store"
            >
              <span class="ul-btn__icon">
                <i class="i-Add"></i>
              </span>
              <span class="ul-btn__text ml-1">{{$t('Add')}}</span>
            </router-link>
          </div>
        </div>

        <vue-good-table
          mode="remote"
          :columns="columns"
          :totalRows="totalRows"
          :rows="bank_accounts"
          @on-page-change="onPageChange"
          @on-per-page-change="onPerPageChange"
          @on-sort-change="onSortChange"
          @on-search="onSearch"
          :search-options="{
            enabled: true,
            placeholder: $t('Search_this_table'),  
          }"
          :select-options="{ 
            enabled: true ,
            clearSelectionText: '',
          }"
          @on-selected-rows-change="selectionChanged"
          :pagination-options="{
            enabled: true,
            mode: 'records',
            nextLabel: 'next',
            prevLabel: 'prev',
          }"
          styleClass="tableOne table-hover vgt-table"
        >
          <div slot="selected-row-actions">
            <button class="btn btn-danger btn-sm" @click="delete_by_selected()">{{$t('Del')}}</button>
          </div>

          <template slot="table-row" slot-scope="props">
            <span v-if="props.column.field == 'actions'">
              <router-link
                v-if="currentUserPermissions && currentUserPermissions.includes('bank_account_view')"
                title="View"
                v-b-tooltip.hover
                :to="'/app/banking/accounts/detail/'+props.row.id"
              >
                <i class="i-Eye text-25 text-info"></i>
              </router-link>
              <router-link
                v-if="currentUserPermissions && currentUserPermissions.includes('bank_account_edit')"
                title="Edit"
                v-b-tooltip.hover
                :to="'/app/banking/accounts/edit/'+props.row.id"
              >
                <i class="i-Edit text-25 text-success"></i>
              </router-link>
              <a
                title="Delete"
                class="cursor-pointer"
                v-b-tooltip.hover
                v-if="currentUserPermissions && currentUserPermissions.includes('bank_account_delete')"
                @click="Remove_Account(props.row.id)"
              >
                <i class="i-Close-Window text-25 text-danger"></i>
              </a>
            </span>
            <span v-else-if="props.column.field == 'balance'">
              {{ formatNumber(props.row.balance, 2) }}
            </span>
            <span v-else-if="props.column.field == 'is_active'">
              <span v-if="props.row.is_active" class="badge badge-success">{{$t('Active')}}</span>
              <span v-else class="badge badge-danger">{{$t('Inactive')}}</span>
            </span>
          </template>
        </vue-good-table>
      </b-card>

      <!-- Filters Sidebar -->
      <b-sidebar id="sidebar-right" :title="$t('Filter')" bg-variant="white" right shadow>
        <div class="px-3 py-2">
          <b-row>
            <b-col md="12">
              <b-form-group :label="$t('Account_Number')">
                <b-form-input :placeholder="$t('Account_Number')" v-model="Filter_account_number"></b-form-input>
              </b-form-group>
            </b-col>
            <b-col md="12">
              <b-form-group :label="$t('User')">
                <v-select
                  :reduce="label => label.value"
                  :placeholder="$t('Choose_User')"
                  v-model="Filter_user"
                  :options="users.map(users => ({label: users.username + ' (' + users.email + ')', value: users.id}))"
                />
              </b-form-group>
            </b-col>
            <b-col md="12">
              <b-form-group :label="$t('Bank_Name')">
                <b-form-input :placeholder="$t('Bank_Name')" v-model="Filter_bank_name"></b-form-input>
              </b-form-group>
            </b-col>
            <b-col md="6" sm="12">
              <b-button @click="Get_Accounts(serverParams.page)" variant="primary m-1" size="sm" block>
                <i class="i-Filter-2"></i>
                {{ $t("Filter") }}
              </b-button>
            </b-col>
            <b-col md="6" sm="12">
              <b-button @click="Reset_Filter()" variant="danger m-1" size="sm" block>
                <i class="i-Power-2"></i>
                {{ $t("Reset") }}
              </b-button>
            </b-col>
          </b-row>
        </div>
      </b-sidebar>
    </div>

    <!-- Transaction Modal -->
    <b-modal
      id="transaction-modal"
      :title="transactionModalTitle"
      size="lg"
      hide-footer
      @hidden="resetTransactionForm"
    >
      <validation-observer ref="Create_Transaction">
        <b-form @submit.prevent="Submit_Transaction">
          <b-row>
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

            <!-- Payslip Attachment -->
            <b-col lg="12" md="12" sm="12">
              <b-form-group :label="$t('Payslip_Attachment')">
                <b-form-file
                  ref="payslipFileInput"
                  v-model="transaction.payslip_file"
                  accept="image/*"
                  :placeholder="$t('Choose_file')"
                  :browse-text="$t('Browse')"
                  @change="onPayslipFileChange"
                />
                <small class="form-text text-muted">
                  {{$t('Max_file_size')}}: 1MB ({{$t('PNG_JPG_or_other_image_formats')}})
                </small>
                <div v-if="transaction.payslip_file" class="mt-2">
                  <small class="text-success">
                    <i class="i-Check"></i> {{ transaction.payslip_file.name }} 
                    ({{ formatFileSize(transaction.payslip_file.size) }})
                  </small>
                  <b-button 
                    variant="link" 
                    size="sm" 
                    class="p-0 ml-2"
                    @click="clearPayslipFile"
                  >
                    <i class="i-Close text-danger"></i> {{$t('Remove')}}
                  </b-button>
                </div>
              </b-form-group>
            </b-col>

            <b-col md="12">
              <b-form-group>
                <b-button variant="primary" type="submit" :disabled="SubmitProcessing">{{$t('submit')}}</b-button>
                <b-button variant="secondary" @click="$bvModal.hide('transaction-modal')" class="ml-2">{{$t('Cancel')}}</b-button>
                <div v-once class="typo__p" v-if="SubmitProcessing">
                  <div class="spinner sm spinner-primary mt-3"></div>
                </div>
              </b-form-group>
            </b-col>
          </b-row>
        </b-form>
      </validation-observer>
    </b-modal>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import NProgress from "nprogress";
import jsPDF from "jspdf";
import "jspdf-autotable";
import EthiopianDatePicker from '../../../../components/common/EthiopianDatePicker.vue';

export default {
  metaInfo: {
    title: "Banking"
  },
  components: {
    EthiopianDatePicker
  },
  data() {
    return {
      isLoading: true,
      serverParams: {
        columnFilters: {},
        sort: {
          field: "id",
          type: "desc"
        },
        page: 1,
        perPage: 10
      },
      selectedIds: [],
      totalRows: "",
      search: "",
      limit: "10",
      Filter_account_number: "",
      Filter_user: "",
      Filter_bank_name: "",
      bank_accounts: [],
      users: [],
      statistics: {
        total_accounts: 0,
        total_transactions: 0,
        total_transfers: 0,
        total_deposits: 0,
        total_withdrawals: 0
      },
      SubmitProcessing: false,
      selectedAccount: null,
      transaction: {
        type: "",
        bank_account_id: "",
        to_bank_account_id: "",
        amount: "",
        transaction_date: "",
        description: "",
        payslip_file: null
      }
    };
  },

  computed: {
    ...mapGetters(["currentUserPermissions", "currentUser"]),
    columns() {
      return [
        {
          label: this.$t("Account_Number"),
          field: "account_number",
          tdClass: "text-left",
          thClass: "text-left"
        },
        {
          label: this.$t("Account_Name"),
          field: "account_name",
          tdClass: "text-left",
          thClass: "text-left"
        },
        {
          label: this.$t("Bank_Name"),
          field: "bank_name",
          tdClass: "text-left",
          thClass: "text-left"
        },
        {
          label: this.$t("User"),
          field: "user_name",
          tdClass: "text-left",
          thClass: "text-left"
        },
        {
          label: this.$t("Balance"),
          field: "balance",
          type: "decimal",
          tdClass: "text-left",
          thClass: "text-left"
        },
        {
          label: this.$t("Status"),
          field: "is_active",
          tdClass: "text-center",
          thClass: "text-center"
        },
        {
          label: this.$t("Action"),
          field: "actions",
          html: true,
          tdClass: "text-right",
          thClass: "text-right",
          sortable: false
        }
      ];
    },
    transactionModalTitle() {
      if (this.transaction.type === 'deposit') return this.$t('Deposit');
      if (this.transaction.type === 'withdrawal') return this.$t('Withdrawal');
      if (this.transaction.type === 'transfer') return this.$t('Transfer');
      return this.$t('Create_Transaction');
    },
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

    openTransactionModal(type) {
      this.transaction.type = type;
      this.transaction.to_bank_account_id = "";
      this.transaction.transaction_date = this.getTodayDate();
      this.transaction.payslip_file = null;
      this.$bvModal.show('transaction-modal');
    },

    resetTransactionForm() {
      this.transaction = {
        type: "",
        bank_account_id: "",
        to_bank_account_id: "",
        amount: "",
        transaction_date: this.getTodayDate(),
        description: "",
        payslip_file: null
      };
      this.selectedAccount = null;
    },

    getTodayDate() {
      const today = new Date();
      const year = today.getFullYear();
      const month = String(today.getMonth() + 1).padStart(2, '0');
      const day = String(today.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    },

    onAccountChange() {
      this.selectedAccount = this.bank_accounts.find(acc => acc.id === this.transaction.bank_account_id);
    },

    onPayslipFileChange(event) {
      const file = event.target.files[0];
      if (file) {
        // Validate file type (must be image)
        if (!file.type.startsWith('image/')) {
          this.makeToast("danger", this.$t("File_must_be_an_image"), this.$t("Failed"));
          this.clearPayslipFile();
          return;
        }

        // Validate file size (max 1MB)
        const maxSize = 1 * 1024 * 1024; // 1MB in bytes
        if (file.size > maxSize) {
          this.makeToast("danger", this.$t("File_size_must_not_exceed_1MB"), this.$t("Failed"));
          this.clearPayslipFile();
          return;
        }

        this.transaction.payslip_file = file;
      }
    },

    clearPayslipFile() {
      this.transaction.payslip_file = null;
      // Reset file input using ref
      if (this.$refs.payslipFileInput) {
        this.$refs.payslipFileInput.reset();
      }
    },

    formatFileSize(bytes) {
      if (bytes === 0) return '0 Bytes';
      const k = 1024;
      const sizes = ['Bytes', 'KB', 'MB'];
      const i = Math.floor(Math.log(bytes) / Math.log(k));
      return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
    },

    Submit_Transaction() {
      this.$refs.Create_Transaction.validate().then(success => {
        if (!success) {
          this.makeToast("danger", this.$t("Please_fill_the_form_correctly"), this.$t("Failed"));
        } else {
          this.Create_Transaction();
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

    Create_Transaction() {
      this.SubmitProcessing = true;
      NProgress.start();

      const formData = new FormData();
      formData.append('transaction[type]', this.transaction.type);
      formData.append('transaction[bank_account_id]', this.transaction.bank_account_id);
      if (this.transaction.to_bank_account_id) {
        formData.append('transaction[to_bank_account_id]', this.transaction.to_bank_account_id);
      }
      formData.append('transaction[amount]', this.transaction.amount);
      formData.append('transaction[transaction_date]', this.transaction.transaction_date);
      if (this.transaction.description) {
        formData.append('transaction[description]', this.transaction.description);
      }
      if (this.transaction.payslip_file) {
        formData.append('transaction[payslip_file]', this.transaction.payslip_file);
      }

      axios
        .post("bank_transactions", formData, {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        })
        .then(response => {
          NProgress.done();
          this.SubmitProcessing = false;
          this.$bvModal.hide('transaction-modal');
          this.resetTransactionForm();
          this.Get_Statistics();
          this.Get_Accounts(this.serverParams.page);
          this.makeToast("success", this.$t("Successfully_Created"), this.$t("Success"));
        })
        .catch(error => {
          NProgress.done();
          let message = error.response?.data?.message || this.$t("InvalidData");
          this.makeToast("danger", message, this.$t("Failed"));
          this.SubmitProcessing = false;
        });
    },

    Get_Statistics() {
      axios
        .get("bank_accounts/statistics")
        .then(response => {
          this.statistics = response.data;
        })
        .catch(error => {
          console.error('Error fetching statistics:', error);
        });
    },

    Accounts_PDF() {
      var self = this;
      let pdf = new jsPDF("p", "pt");
      let columns = [
        { title: "Account Number", dataKey: "account_number" },
        { title: "Account Name", dataKey: "account_name" },
        { title: "Bank Name", dataKey: "bank_name" },
        { title: "User", dataKey: "user_name" },
        { title: "Balance", dataKey: "balance" }
      ];
      pdf.autoTable(columns, self.bank_accounts);
      pdf.text("Bank Accounts List", 40, 25);
      pdf.save("Bank_Accounts_List.pdf");
    },

    updateParams(newProps) {
      this.serverParams = Object.assign({}, this.serverParams, newProps);
    },

    onPageChange({ currentPage }) {
      if (this.serverParams.page !== currentPage) {
        this.updateParams({ page: currentPage });
        this.Get_Accounts(currentPage);
      }
    },

    onPerPageChange({ currentPerPage }) {
      if (this.limit !== currentPerPage) {
        this.limit = currentPerPage;
        this.updateParams({ page: 1, perPage: currentPerPage });
        this.Get_Accounts(1);
      }
    },

    selectionChanged({ selectedRows }) {
      this.selectedIds = [];
      selectedRows.forEach((row) => {
        this.selectedIds.push(row.id);
      });
    },

    onSortChange(params) {
      let field = "";
      if (params[0].field == "user_name") {
        field = "user_id";
      } else {
        field = params[0].field;
      }
      this.updateParams({
        sort: {
          type: params[0].type,
          field: field
        }
      });
      this.Get_Accounts(this.serverParams.page);
    },

    onSearch(value) {
      this.search = value.searchTerm;
      this.Get_Accounts(this.serverParams.page);
    },

    Reset_Filter() {
      this.search = "";
      this.Filter_account_number = "";
      this.Filter_user = "";
      this.Filter_bank_name = "";
      this.Get_Accounts(this.serverParams.page);
    },

    setToStrings() {
      if (this.Filter_user === null) {
        this.Filter_user = "";
      }
    },

    Get_Accounts(page) {
      NProgress.start();
      NProgress.set(0.1);
      this.setToStrings();
      axios
        .get(
          "bank_accounts?page=" +
            page +
            "&account_number=" +
            this.Filter_account_number +
            "&user_id=" +
            this.Filter_user +
            "&bank_name=" +
            this.Filter_bank_name +
            "&SortField=" +
            this.serverParams.sort.field +
            "&SortType=" +
            this.serverParams.sort.type +
            "&search=" +
            this.search +
            "&limit=" +
            this.limit
        )
        .then(response => {
          this.bank_accounts = response.data.bank_accounts;
          this.users = response.data.users;
          this.totalRows = response.data.totalRows;
          NProgress.done();
          this.isLoading = false;
        })
        .catch(response => {
          NProgress.done();
          setTimeout(() => {
            this.isLoading = false;
          }, 500);
        });
    },

    Remove_Account(id) {
      this.$swal({
        title: this.$t("Delete.Title"),
        text: this.$t("Delete.Text"),
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        cancelButtonText: this.$t("Delete.cancelButtonText"),
        confirmButtonText: this.$t("Delete.confirmButtonText")
      }).then(result => {
        if (result.value) {
          NProgress.start();
          NProgress.set(0.1);
          axios
            .delete("bank_accounts/" + id)
            .then(() => {
              this.$swal(
                this.$t("Delete.Deleted"),
                this.$t("Account_Deleted"),
                "success"
              );
              Fire.$emit("Delete_Account");
              this.Get_Statistics();
            })
            .catch(error => {
              setTimeout(() => NProgress.done(), 500);
              let message = error.response?.data?.message || this.$t("Delete.Therewassomethingwronge");
              this.$swal(
                this.$t("Delete.Failed"),
                message,
                "warning"
              );
            });
        }
      });
    },

    delete_by_selected() {
      this.$swal({
        title: this.$t("Delete.Title"),
        text: this.$t("Delete.Text"),
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        cancelButtonText: this.$t("Delete.cancelButtonText"),
        confirmButtonText: this.$t("Delete.confirmButtonText")
      }).then(result => {
        if (result.value) {
          NProgress.start();
          NProgress.set(0.1);
          axios
            .post("bank_accounts_delete_by_selection", {
              selectedIds: this.selectedIds
            })
            .then(() => {
              this.$swal(
                this.$t("Delete.Deleted"),
                this.$t("Account_Deleted"),
                "success"
              );
              Fire.$emit("Delete_Account");
              this.Get_Statistics();
            })
            .catch(() => {
              setTimeout(() => NProgress.done(), 500);
              this.$swal(
                this.$t("Delete.Failed"),
                this.$t("Delete.Therewassomethingwronge"),
                "warning"
              );
            });
        }
      });
    }
  },

  created: function() {
    this.Get_Statistics();
    this.Get_Accounts(1);
    Fire.$on("Delete_Account", () => {
      setTimeout(() => {
        NProgress.done();
        this.Get_Accounts(this.serverParams.page);
      }, 500);
    });
  }
};
</script>

