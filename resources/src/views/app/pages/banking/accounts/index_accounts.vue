<template>
  <div class="main-content">
    <breadcumb :page="$t('Bank_Accounts')" :folder="$t('Banking')"/>

    <div v-if="isLoading" class="loading_page spinner spinner-primary mr-3"></div>
    <div v-else>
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
        <div slot="table-actions" class="mt-2 mb-3">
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
    </div>

    <!-- Multiple Filters -->
    <b-sidebar id="sidebar-right" :title="$t('Filter')" bg-variant="white" right shadow>
      <div class="px-3 py-2">
        <b-row>
          <!-- Account Number  -->
          <b-col md="12">
            <b-form-group :label="$t('Account_Number')">
              <b-form-input :placeholder="$t('Account_Number')" v-model="Filter_account_number"></b-form-input>
            </b-form-group>
          </b-col>

          <!-- User  -->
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

          <!-- Bank Name  -->
          <b-col md="12">
            <b-form-group :label="$t('Bank_Name')">
              <b-form-input :placeholder="$t('Bank_Name')" v-model="Filter_bank_name"></b-form-input>
            </b-form-group>
          </b-col>

          <b-col md="6" sm="12">
            <b-button
              @click="Get_Accounts(serverParams.page)"
              variant="primary m-1"
              size="sm"
              block
            >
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
</template>

<script>
import { mapActions, mapGetters } from "vuex";
import NProgress from "nprogress";
import jsPDF from "jspdf";
import "jspdf-autotable";

export default {
  metaInfo: {
    title: "Bank Accounts"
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
      users: []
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
    }
  },

  methods: {
    formatNumber(number, decimals) {
      return parseFloat(number).toFixed(decimals);
    },

    //---------------------- Accounts PDF -------------------------------\\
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

    //------ update Params Table
    updateParams(newProps) {
      this.serverParams = Object.assign({}, this.serverParams, newProps);
    },

    //---- Event Page Change
    onPageChange({ currentPage }) {
      if (this.serverParams.page !== currentPage) {
        this.updateParams({ page: currentPage });
        this.Get_Accounts(currentPage);
      }
    },

    //---- Event Per Page Change
    onPerPageChange({ currentPerPage }) {
      if (this.limit !== currentPerPage) {
        this.limit = currentPerPage;
        this.updateParams({ page: 1, perPage: currentPerPage });
        this.Get_Accounts(1);
      }
    },

    //---- Event Select Rows
    selectionChanged({ selectedRows }) {
      this.selectedIds = [];
      selectedRows.forEach((row, index) => {
        this.selectedIds.push(row.id);
      });
    },

    //------ Event Sort Change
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

    //------ Event Search
    onSearch(value) {
      this.search = value.searchTerm;
      this.Get_Accounts(this.serverParams.page);
    },

    //------ Reset Filter
    Reset_Filter() {
      this.search = "";
      this.Filter_account_number = "";
      this.Filter_user = "";
      this.Filter_bank_name = "";
      this.Get_Accounts(this.serverParams.page);
    },

    // Simply replaces null values with strings=''
    setToStrings() {
      if (this.Filter_user === null) {
        this.Filter_user = "";
      }
    },

    //------------------------------------------------ Get All Accounts -------------------------------\\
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

    //------------------------------- Remove Account -------------------------\\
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

    //---- Delete Account by selection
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

