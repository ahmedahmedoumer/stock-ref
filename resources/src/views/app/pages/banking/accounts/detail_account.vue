<template>
  <div class="main-content">
    <breadcumb :page="$t('Bank_Account_Details')" :folder="$t('Banking')"/>
    <div v-if="isLoading" class="loading_page spinner spinner-primary mr-3"></div>
    <div v-else>
      <b-row>
        <b-col lg="12" md="12" sm="12">
          <b-card>
            <b-row>
              <b-col md="6">
                <h5>{{$t('Account_Information')}}</h5>
                <table class="table table-borderless">
                  <tr>
                    <td><strong>{{$t('Account_Number')}}:</strong></td>
                    <td>{{ bank_account.account_number }}</td>
                  </tr>
                  <tr>
                    <td><strong>{{$t('Account_Name')}}:</strong></td>
                    <td>{{ bank_account.account_name }}</td>
                  </tr>
                  <tr>
                    <td><strong>{{$t('Bank_Name')}}:</strong></td>
                    <td>{{ bank_account.bank_name || '-' }}</td>
                  </tr>
                  <tr>
                    <td><strong>{{$t('Branch_Name')}}:</strong></td>
                    <td>{{ bank_account.branch_name || '-' }}</td>
                  </tr>
                  <tr>
                    <td><strong>{{$t('User')}}:</strong></td>
                    <td>{{ bank_account.user ? bank_account.user.username : '-' }}</td>
                  </tr>
                  <tr>
                    <td><strong>{{$t('Balance')}}:</strong></td>
                    <td><strong class="text-success">{{ formatNumber(bank_account.balance, 2) }}</strong></td>
                  </tr>
                  <tr>
                    <td><strong>{{$t('Status')}}:</strong></td>
                    <td>
                      <span v-if="bank_account.is_active" class="badge badge-success">{{$t('Active')}}</span>
                      <span v-else class="badge badge-danger">{{$t('Inactive')}}</span>
                    </td>
                  </tr>
                  <tr v-if="bank_account.notes">
                    <td><strong>{{$t('Notes')}}:</strong></td>
                    <td>{{ bank_account.notes }}</td>
                  </tr>
                </table>
              </b-col>
              <b-col md="6" class="text-right">
                <router-link
                  v-if="currentUserPermissions && currentUserPermissions.includes('bank_account_edit')"
                  :to="'/app/banking/accounts/edit/' + bank_account.id"
                  class="btn btn-primary m-1"
                >
                  <i class="i-Edit"></i> {{$t('Edit')}}
                </router-link>
              </b-col>
            </b-row>
          </b-card>
        </b-col>

        <b-col lg="12" md="12" sm="12" class="mt-3">
          <b-card>
            <h5>{{$t('Transaction_History')}}</h5>
            <vue-good-table
              :columns="transactionColumns"
              :rows="transactions"
              styleClass="tableOne table-hover vgt-table"
              :sort-options="{
                enabled: true,
                initialSortBy: { field: 'transaction_date', type: 'desc' }
              }"
              :pagination-options="{
                enabled: true,
                mode: 'records',
                perPage: 10
              }"
            >
              <template slot="table-row" slot-scope="props">
                <span v-if="props.column.field == 'transaction_date'">
                  {{ formatDate(props.row.transaction_date) }}
                </span>
                <span v-else-if="props.column.field == 'type'">
                  <span v-if="props.row.type == 'deposit'" class="badge badge-success">{{$t('Deposit')}}</span>
                  <span v-else-if="props.row.type == 'withdrawal'" class="badge badge-danger">{{$t('Withdrawal')}}</span>
                  <span v-else-if="props.row.type == 'transfer'" class="badge badge-info">{{$t('Transfer')}}</span>
                </span>
                <span v-else-if="props.column.field == 'amount'">
                  {{ formatNumber(props.row.amount, 2) }}
                </span>
                <span v-else-if="props.column.field == 'description'">
                  {{ props.row.description || '-' }}
                </span>
                <span v-else-if="props.column.field == 'balance_after'">
                  <strong class="text-success">{{ formatNumber(props.row.balance_after, 2) }}</strong>
                </span>
                <span v-else-if="props.column.field == 'related_account'">
                  <span v-if="props.row.type == 'transfer'">
                    <span v-if="props.row.from_account == bank_account.account_number">
                      {{$t('To')}}: {{ props.row.to_account }}
                    </span>
                    <span v-else>
                      {{$t('From')}}: {{ props.row.from_account }}
                    </span>
                  </span>
                  <span v-else>-</span>
                </span>
                <span v-else-if="props.column.field == 'actions'">
                  <a
                    v-if="props.row.payslip_id"
                    title="Download Payslip"
                    class="cursor-pointer mr-2"
                    v-b-tooltip.hover
                    @click="downloadPayslip(props.row.payslip_id)"
                  >
                    <i class="i-Download text-25 text-info"></i>
                  </a>
                  <router-link
                    v-if="currentUserPermissions && currentUserPermissions.includes('bank_transaction_edit')"
                    title="Edit"
                    v-b-tooltip.hover
                    class="mr-2"
                    :to="{ name: 'edit_bank_transaction', params: { id: props.row.id }, query: { account_id: bank_account.id } }"
                  >
                    <i class="i-Edit text-25 text-success"></i>
                  </router-link>
                  <a
                    title="Delete"
                    class="cursor-pointer"
                    v-b-tooltip.hover
                    v-if="currentUserPermissions && currentUserPermissions.includes('bank_transaction_delete')"
                    @click="Remove_Transaction(props.row.id)"
                  >
                    <i class="i-Close-Window text-25 text-danger"></i>
                  </a>
                </span>
              </template>
            </vue-good-table>
          </b-card>
        </b-col>

        <!-- Payslips Section -->
        <b-col lg="12" md="12" sm="12" class="mt-3">
          <b-card>
            <div class="d-flex justify-content-between align-items-center mb-3">
              <h5>{{$t('Payslips')}}</h5>
            </div>

            <div v-if="payslips.length === 0" class="text-center text-muted py-4">
              {{$t('No_Payslips')}}
            </div>

            <vue-good-table
              v-else
              :columns="payslipColumns"
              :rows="payslips"
              styleClass="tableOne table-hover vgt-table"
              :pagination-options="{
                enabled: true,
                mode: 'records',
                perPage: 10
              }"
            >
              <template slot="table-row" slot-scope="props">
                <span v-if="props.column.field == 'payslip_date'">
                  {{ formatDate(props.row.payslip_date) }}
                </span>
                <span v-else-if="props.column.field == 'transaction'">
                  <span v-if="props.row.bank_transaction">
                    {{ props.row.bank_transaction.Ref }} - 
                    <span v-if="props.row.bank_transaction.type == 'deposit'" class="badge badge-success">{{$t('Deposit')}}</span>
                    <span v-else-if="props.row.bank_transaction.type == 'withdrawal'" class="badge badge-danger">{{$t('Withdrawal')}}</span>
                    <span v-else-if="props.row.bank_transaction.type == 'transfer'" class="badge badge-info">{{$t('Transfer')}}</span>
                  </span>
                  <span v-else class="text-muted">-</span>
                </span>
                <span v-else-if="props.column.field == 'amount'">
                  {{ formatNumber(props.row.amount, 2) }}
                </span>
                <span v-else-if="props.column.field == 'actions'">
                  <a
                    href="javascript:void(0);"
                    title="Download"
                    v-b-tooltip.hover
                    class="cursor-pointer mr-2"
                    @click.prevent="downloadPayslip(props.row.id)"
                  >
                    <i class="i-Download text-25 text-primary"></i>
                  </a>
                  <a
                    v-if="currentUserPermissions && currentUserPermissions.includes('bank_account_delete')"
                    title="Delete"
                    class="cursor-pointer"
                    v-b-tooltip.hover
                    @click="Remove_Payslip(props.row.id)"
                  >
                    <i class="i-Close-Window text-25 text-danger"></i>
                  </a>
                </span>
              </template>
            </vue-good-table>
          </b-card>
        </b-col>
      </b-row>

      <!-- Payslip Upload Modal -->
      <b-modal
        id="payslipModal"
        :title="$t('Upload_Payslip')"
        size="lg"
        @hidden="resetPayslipForm"
      >
        <validation-observer ref="Payslip_Form">
          <b-form @submit.prevent="Submit_Payslip">
            <b-row>
              <b-col lg="12" md="12" sm="12" v-if="payslip.bank_transaction_id">
                <b-form-group :label="$t('Transaction')">
                  <b-form-input
                    :value="getTransactionDisplay(payslip.bank_transaction_id)"
                    readonly
                    disabled
                  />
                </b-form-group>
              </b-col>

              <b-col lg="6" md="6" sm="12">
                <validation-provider name="payslip_date" :rules="{ required: true}">
                  <b-form-group slot-scope="{ valid, errors }" :label="$t('Date') + ' ' + '*'">
                    <EthiopianDatePicker
                      :class="{'is-invalid': !!errors.length}"
                      :state="errors[0] ? false : (valid ? true : null)"
                      v-model="payslip.payslip_date"
                      :placeholder="$t('Date')"
                    />
                    <b-form-invalid-feedback>{{ errors[0] }}</b-form-invalid-feedback>
                  </b-form-group>
                </validation-provider>
              </b-col>

              <b-col lg="6" md="6" sm="12">
                <validation-provider name="amount" :rules="{ required: true, numeric: true, min_value: 0}">
                  <b-form-group slot-scope="{ valid, errors }" :label="$t('Amount') + ' ' + '*'">
                    <b-form-input
                      :class="{'is-invalid': !!errors.length}"
                      :state="errors[0] ? false : (valid ? true : null)"
                      v-model="payslip.amount"
                      type="number"
                      step="0.01"
                      :placeholder="$t('Amount')"
                    />
                    <b-form-invalid-feedback>{{ errors[0] }}</b-form-invalid-feedback>
                  </b-form-group>
                </validation-provider>
              </b-col>

              <b-col lg="12" md="12" sm="12">
                <validation-provider name="file" :rules="{ required: true}">
                  <b-form-group slot-scope="{ valid, errors }" :label="$t('File') + ' ' + '*'">
                    <b-form-file
                      :class="{'is-invalid': !!errors.length}"
                      :state="errors[0] ? false : (valid ? true : null)"
                      v-model="payslip.file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      :placeholder="$t('Choose_file')"
                    />
                    <small class="form-text text-muted">{{$t('Max_file_size')}}: 10MB (PDF, JPG, PNG)</small>
                    <b-form-invalid-feedback>{{ errors[0] }}</b-form-invalid-feedback>
                  </b-form-group>
                </validation-provider>
              </b-col>

              <b-col lg="12" md="12" sm="12">
                <b-form-group :label="$t('Notes')">
                  <textarea
                    v-model="payslip.notes"
                    rows="3"
                    class="form-control"
                    :placeholder="$t('Notes')"
                  ></textarea>
                </b-form-group>
              </b-col>
            </b-row>
          </b-form>
        </validation-observer>

        <template slot="modal-footer">
          <b-button variant="secondary" @click="$bvModal.hide('payslipModal')">{{$t('Cancel')}}</b-button>
          <b-button variant="primary" @click="Submit_Payslip" :disabled="SubmitProcessing">
            <span v-if="SubmitProcessing">
              <span class="spinner-border spinner-border-sm" role="status"></span>
            </span>
            <span v-else>{{$t('Upload')}}</span>
          </b-button>
        </template>
      </b-modal>
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import NProgress from "nprogress";
import Kenat, { toEC, monthNames } from 'kenat';
import EthiopianDatePicker from '../../../../../components/common/EthiopianDatePicker.vue';

export default {
  metaInfo: {
    title: "Bank Account Details"
  },
  components: {
    EthiopianDatePicker
  },
  data() {
    return {
      isLoading: true,
      bank_account: {},
      transactions: [],
      payslips: [],
      SubmitProcessing: false,
      payslip: {
        bank_transaction_id: null,
        payslip_date: this.getTodayDate(),
        amount: '',
        file: null,
        notes: ''
      }
    };
  },

  computed: {
    ...mapGetters(["currentUserPermissions"]),
    payslipColumns() {
      return [
        {
          label: this.$t("Payslip_Number"),
          field: "payslip_number",
          tdClass: "text-left",
          thClass: "text-left"
        },
        {
          label: this.$t("Date"),
          field: "payslip_date",
          tdClass: "text-left",
          thClass: "text-left",
          sortable: true
        },
        {
          label: this.$t("Transaction"),
          field: "transaction",
          tdClass: "text-left",
          thClass: "text-left"
        },
        {
          label: this.$t("Amount"),
          field: "amount",
          tdClass: "text-right",
          thClass: "text-right",
          sortable: true
        },
        {
          label: this.$t("Notes"),
          field: "notes",
          tdClass: "text-left",
          thClass: "text-left"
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
    transactionColumns() {
      return [
        {
          label: this.$t("Date"),
          field: "transaction_date",
          tdClass: "text-left",
          thClass: "text-left",
          type: "date",
          dateInputFormat: "yyyy-MM-dd",
          dateOutputFormat: "yyyy-MM-dd"
        },
        {
          label: this.$t("Reference"),
          field: "Ref",
          tdClass: "text-left",
          thClass: "text-left"
        },
        {
          label: this.$t("Type"),
          field: "type",
          tdClass: "text-center",
          thClass: "text-center"
        },
        {
          label: this.$t("Amount"),
          field: "amount",
          tdClass: "text-right",
          thClass: "text-right"
        },
        {
          label: this.$t("Related_Account"),
          field: "related_account",
          tdClass: "text-left",
          thClass: "text-left"
        },
        {
          label: this.$t("Description"),
          field: "description",
          tdClass: "text-left",
          thClass: "text-left"
        },
        {
          label: this.$t("Balance"),
          field: "balance_after",
          tdClass: "text-right",
          thClass: "text-right"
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
    }
  },

  methods: {
    formatNumber(number, decimals) {
      return parseFloat(number).toFixed(decimals);
    },

    formatDate(dateString) {
      if (!dateString) return '-';
      try {
        // Handle invalid date strings (like "-000001-11-30T00:00:00.000000Z")
        if (typeof dateString === 'string' && (dateString.includes('-00000') || dateString.startsWith('-'))) {
          return '-';
        }
        
        // Parse the date string directly to avoid timezone issues
        // Expected format: YYYY-MM-DD or ISO format
        let gYear, gMonth, gDay;
        
        if (typeof dateString === 'string' && dateString.match(/^\d{4}-\d{2}-\d{2}/)) {
          // Direct YYYY-MM-DD format - parse directly without timezone conversion
          const parts = dateString.split('T')[0].split('-');
          gYear = parseInt(parts[0], 10);
          gMonth = parseInt(parts[1], 10);
          gDay = parseInt(parts[2], 10);
        } else {
          // Try parsing as Date object, but use UTC methods to avoid timezone shifts
          const date = new Date(dateString);
          if (isNaN(date.getTime())) {
            // If date parsing fails, try to extract from string format
            const match = dateString.match(/(\d{4})-(\d{2})-(\d{2})/);
            if (match) {
              gYear = parseInt(match[1], 10);
              gMonth = parseInt(match[2], 10);
              gDay = parseInt(match[3], 10);
            } else {
              return '-';
            }
          } else {
            // Use UTC methods to avoid timezone shifts
            gYear = date.getUTCFullYear();
            gMonth = date.getUTCMonth() + 1;
            gDay = date.getUTCDate();
          }
        }
        
        // Validate parsed values - check for negative years, invalid ranges, etc.
        if (isNaN(gYear) || isNaN(gMonth) || isNaN(gDay) || 
            gYear < 1900 || gYear > 2100 || 
            gMonth < 1 || gMonth > 12 || 
            gDay < 1 || gDay > 31) {
          return '-';
        }
        
        // Convert to Ethiopian calendar using kenat
        const eth = toEC(gYear, gMonth, gDay);
        
        // Validate Ethiopian date conversion
        if (!eth || !eth.year || !eth.month || !eth.day) {
          return '-';
        }
        
        // Format using Kenat to match the date picker display format (month name + day + year)
        const et = new Kenat({ year: eth.year, month: eth.month, day: eth.day });
        return et.format({ lang: 'amharic', showWeekday: false, useGeez: false });
      } catch (e) {
        console.error('Error formatting date:', e, dateString);
        // Fallback to dash for invalid dates
        return '-';
      }
    },

    Get_Account_Details() {
      NProgress.start();
      axios
        .get("bank_accounts/" + this.$route.params.id)
        .then(response => {
          this.bank_account = response.data.bank_account;
          this.transactions = response.data.transactions;
          this.payslips = response.data.payslips || [];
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

    getTodayDate() {
      const today = new Date();
      const year = today.getFullYear();
      const month = String(today.getMonth() + 1).padStart(2, '0');
      const day = String(today.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    },

    openPayslipModal() {
      this.payslip.bank_transaction_id = null;
      this.payslip.payslip_date = this.getTodayDate();
      this.payslip.amount = '';
      this.$bvModal.show('payslipModal');
    },

    openPayslipModalForTransaction(transactionId) {
      const transaction = this.transactions.find(t => t.id === transactionId);
      if (transaction) {
        this.payslip.bank_transaction_id = transactionId;
        this.payslip.payslip_date = transaction.transaction_date ? transaction.transaction_date.split('T')[0] : this.getTodayDate();
        this.payslip.amount = transaction.amount || '';
      } else {
        this.payslip.bank_transaction_id = transactionId;
        this.payslip.payslip_date = this.getTodayDate();
        this.payslip.amount = '';
      }
      this.$bvModal.show('payslipModal');
    },

    getTransactionDisplay(transactionId) {
      const transaction = this.transactions.find(t => t.id === transactionId);
      if (transaction) {
        const typeLabels = {
          'deposit': this.$t('Deposit'),
          'withdrawal': this.$t('Withdrawal'),
          'transfer': this.$t('Transfer')
        };
        return `${transaction.Ref} - ${typeLabels[transaction.type] || transaction.type} - ${this.formatNumber(transaction.amount, 2)}`;
      }
      return '';
    },

    downloadPayslip(payslipId) {
      if (!payslipId) return;
      
      NProgress.start();
      axios
        .get(`payslips/${payslipId}/download`, {
          responseType: 'blob'
        })
        .then(response => {
          // Create a blob URL and trigger download
          const url = window.URL.createObjectURL(new Blob([response.data]));
          const link = document.createElement('a');
          link.href = url;
          
          // Get filename from Content-Disposition header or use default
          const contentDisposition = response.headers['content-disposition'];
          let filename = 'payslip.pdf';
          if (contentDisposition) {
            const filenameMatch = contentDisposition.match(/filename="?(.+)"?/i);
            if (filenameMatch) {
              filename = filenameMatch[1];
            }
          }
          
          link.setAttribute('download', filename);
          document.body.appendChild(link);
          link.click();
          link.remove();
          window.URL.revokeObjectURL(url);
          
          NProgress.done();
          this.makeToast("success", this.$t("Payslip_Downloaded_Successfully"), this.$t("Success"));
        })
        .catch(error => {
          NProgress.done();
          let message = error.response?.data?.message || this.$t("Failed_to_download_payslip");
          this.makeToast("danger", message, this.$t("Failed"));
        });
    },

    resetPayslipForm() {
      this.payslip = {
        bank_transaction_id: null,
        payslip_date: this.getTodayDate(),
        amount: '',
        file: null,
        notes: ''
      };
      if (this.$refs.Payslip_Form) {
        this.$refs.Payslip_Form.reset();
      }
    },

    Submit_Payslip() {
      this.$refs.Payslip_Form.validate().then(success => {
        if (!success) {
          this.makeToast("danger", this.$t("Please_fill_the_form_correctly"), this.$t("Failed"));
          return;
        }

        if (!this.payslip.file) {
          this.makeToast("danger", this.$t("Please_select_a_file"), this.$t("Failed"));
          return;
        }

        this.SubmitProcessing = true;
        NProgress.start();

        const formData = new FormData();
        formData.append('payslip[bank_account_id]', this.bank_account.id);
        if (this.payslip.bank_transaction_id) {
          formData.append('payslip[bank_transaction_id]', this.payslip.bank_transaction_id);
        }
        formData.append('payslip[payslip_date]', this.payslip.payslip_date);
        formData.append('payslip[amount]', this.payslip.amount);
        formData.append('payslip[file]', this.payslip.file);
        if (this.payslip.notes) {
          formData.append('payslip[notes]', this.payslip.notes);
        }

        axios
          .post("payslips", formData, {
            headers: {
              'Content-Type': 'multipart/form-data'
            }
          })
          .then(response => {
            NProgress.done();
            this.SubmitProcessing = false;
            this.$bvModal.hide('payslipModal');
            this.makeToast("success", this.$t("Payslip_Uploaded_Successfully"), this.$t("Success"));
            this.Get_Account_Details();
            this.resetPayslipForm();
          })
          .catch(error => {
            NProgress.done();
            this.SubmitProcessing = false;
            let message = error.response?.data?.message || this.$t("Failed_to_upload_payslip");
            this.makeToast("danger", message, this.$t("Failed"));
          });
      });
    },

    Remove_Payslip(id) {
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
          axios
            .delete("payslips/" + id)
            .then(() => {
              this.$swal(
                this.$t("Delete.Deleted"),
                this.$t("Payslip_Deleted"),
                "success"
              );
              this.Get_Account_Details();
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

    Remove_Transaction(id) {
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
            .delete("bank_transactions/" + id)
            .then(() => {
              this.$swal(
                this.$t("Delete.Deleted"),
                this.$t("Transaction_Deleted"),
                "success"
              );
              Fire.$emit("Delete_Transaction");
              this.Get_Account_Details();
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

    //------ Toast
    makeToast(variant, msg, title) {
      this.$root.$bvToast.toast(msg, {
        title: title,
        variant: variant,
        solid: true
      });
    }
  },

  created() {
    this.Get_Account_Details();
    Fire.$on("Delete_Transaction", () => {
      setTimeout(() => {
        NProgress.done();
        this.Get_Account_Details();
      }, 500);
    });
  }
};
</script>

