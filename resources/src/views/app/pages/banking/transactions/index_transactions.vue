<template>
  <div class="main-content">
    <breadcumb :page="$t('Transactions')" :folder="$t('Banking')"/>

    <div v-if="isLoading" class="loading_page spinner spinner-primary mr-3"></div>
    <div v-else>
      <vue-good-table
        mode="remote"
        :columns="columns"
        :totalRows="totalRows"
        :rows="transactions"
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
        <div slot="table-actions" class="mt-2 mb-3">
          <router-link
            class="btn-sm btn btn-primary ripple btn-icon m-1"
            v-if="currentUserPermissions && currentUserPermissions.includes('bank_transaction_add')"
            to="/app/banking/transactions/store"
          >
            <span class="ul-btn__icon">
              <i class="i-Add"></i>
            </span>
            <span class="ul-btn__text ml-1">{{$t('Add')}}</span>
          </router-link>
        </div>

        <template slot="table-row" slot-scope="props">
          <span v-if="props.column.field == 'type'">
            <span v-if="props.row.type == 'deposit'" class="badge badge-success">{{$t('Deposit')}}</span>
            <span v-else-if="props.row.type == 'withdrawal'" class="badge badge-danger">{{$t('Withdrawal')}}</span>
            <span v-else-if="props.row.type == 'transfer'" class="badge badge-info">{{$t('Transfer')}}</span>
          </span>
          <span v-else-if="props.column.field == 'amount'">
            {{ formatNumber(props.row.amount, 2) }}
          </span>
          <span v-else-if="props.column.field == 'actions'">
            <a
              v-if="props.row.payslip_id"
              title="Download Payslip"
              class="cursor-pointer"
              v-b-tooltip.hover
              @click="downloadPayslip(props.row.payslip_id)"
            >
              <i class="i-Download text-25 text-info"></i>
            </a>
          </span>
        </template>
      </vue-good-table>
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import NProgress from "nprogress";

export default {
  metaInfo: {
    title: "Bank Transactions"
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
      transactions: [],
      bank_accounts: []
    };
  },

  computed: {
    ...mapGetters(["currentUserPermissions"]),
    columns() {
      return [
        {
          label: this.$t("Date"),
          field: "transaction_date",
          tdClass: "text-left",
          thClass: "text-left"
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
          label: this.$t("Account"),
          field: "account_number",
          tdClass: "text-left",
          thClass: "text-left"
        },
        {
          label: this.$t("To_Account"),
          field: "to_account_number",
          tdClass: "text-left",
          thClass: "text-left"
        },
        {
          label: this.$t("Amount"),
          field: "amount",
          type: "decimal",
          tdClass: "text-right",
          thClass: "text-right"
        },
        {
          label: this.$t("Description"),
          field: "description",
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
    }
  },

  methods: {
    formatNumber(number, decimals) {
      return parseFloat(number).toFixed(decimals);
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
          this.$root.$bvToast.toast(this.$t("Payslip_Downloaded_Successfully"), {
            title: this.$t("Success"),
            variant: "success",
            solid: true
          });
        })
        .catch(error => {
          NProgress.done();
          let message = error.response?.data?.message || this.$t("Failed_to_download_payslip");
          this.$root.$bvToast.toast(message, {
            title: this.$t("Failed"),
            variant: "danger",
            solid: true
          });
        });
    },

    updateParams(newProps) {
      this.serverParams = Object.assign({}, this.serverParams, newProps);
    },

    onPageChange({ currentPage }) {
      if (this.serverParams.page !== currentPage) {
        this.updateParams({ page: currentPage });
        this.Get_Transactions(currentPage);
      }
    },

    onPerPageChange({ currentPerPage }) {
      if (this.limit !== currentPerPage) {
        this.limit = currentPerPage;
        this.updateParams({ page: 1, perPage: currentPerPage });
        this.Get_Transactions(1);
      }
    },

    selectionChanged({ selectedRows }) {
      this.selectedIds = [];
      selectedRows.forEach((row) => {
        this.selectedIds.push(row.id);
      });
    },

    onSortChange(params) {
      this.updateParams({
        sort: {
          type: params[0].type,
          field: params[0].field
        }
      });
      this.Get_Transactions(this.serverParams.page);
    },

    onSearch(value) {
      this.search = value.searchTerm;
      this.Get_Transactions(this.serverParams.page);
    },

    Get_Transactions(page) {
      NProgress.start();
      axios
        .get(
          "bank_transactions?page=" +
            page +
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
          this.transactions = response.data.transactions;
          this.bank_accounts = response.data.bank_accounts;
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
          axios
            .post("bank_transactions_delete_by_selection", {
              selectedIds: this.selectedIds
            })
            .then(() => {
              this.$swal(this.$t("Delete.Deleted"), this.$t("Transaction_Deleted"), "success");
              Fire.$emit("Delete_Transaction");
            })
            .catch(() => {
              setTimeout(() => NProgress.done(), 500);
              this.$swal(this.$t("Delete.Failed"), this.$t("Delete.Therewassomethingwronge"), "warning");
            });
        }
      });
    }
  },

  created: function() {
    this.Get_Transactions(1);
    Fire.$on("Delete_Transaction", () => {
      setTimeout(() => {
        NProgress.done();
        this.Get_Transactions(this.serverParams.page);
      }, 500);
    });
  }
};
</script>

