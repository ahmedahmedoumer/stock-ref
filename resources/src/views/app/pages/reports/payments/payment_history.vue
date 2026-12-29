<template>
  <div class="main-content">
    <breadcumb :page="$t('PaymentHistory')" :folder="$t('Reports')" />

    <div v-if="isLoading" class="loading_page spinner spinner-primary mr-3"></div>

    <b-col md="12" class="text-center mb-3" v-if="!isLoading">
      <EthiopianDateRangePicker
        v-model="dateRange"
        @update="Submit_filter_dateRange"
        :placeholder="$t('Select Date Range')"
      />
    </b-col>

    <b-card class="wrapper" v-if="!isLoading">
      <vue-good-table
        mode="remote"
        :columns="columns"
        :totalRows="totalRows"
        :rows="rows"
        @on-page-change="onPageChange"
        @on-per-page-change="onPerPageChange"
        @on-sort-change="onSortChange"
        @on-search="onSearch"
        :search-options="{ enabled: true, placeholder: $t('Search_this_table') }"
        :pagination-options="{
          enabled: true,
          mode: 'records',
          nextLabel: 'next',
          prevLabel: 'prev'
        }"
        styleClass="table-hover tableOne vgt-table"
      >
        <div slot="table-actions" class="mt-2 mb-3 payment-history-actions">
          <b-button variant="outline-info ripple m-1" size="sm" v-b-toggle.sidebar-payment-history-filter>
            <i class="i-Filter-2"></i>
            {{ $t("Filter") }}
          </b-button>
          <b-button @click="Payment_PDF()" size="sm" variant="outline-success ripple m-1">
            <i class="i-File-Copy"></i> PDF
          </b-button>
          <vue-excel-xlsx
            class="btn btn-sm btn-outline-danger ripple m-1"
            :data="rows"
            :columns="excelColumns"
            :file-name="'payment_history'"
            :file-type="'xlsx'"
            :sheet-name="'payment_history'"
          >
            <i class="i-File-Excel"></i> EXCEL
          </vue-excel-xlsx>
        </div>
        <template slot="table-row" slot-scope="props">
          <span v-if="props.column.field === 'date'">
            {{ formatDate(props.row.date) }}
          </span>
          <span v-else-if="props.column.field === 'payment_type'">
            {{ props.row.payment_type }} ({{ props.row.party_type }})
          </span>
          <span v-else-if="props.column.field === 'document_ref'">
            <router-link
              v-if="props.row.document_id && props.row.payment_type === 'Sale'"
              :to="'/app/sales/detail/' + props.row.document_id"
            >
              {{ props.row.document_ref }}
            </router-link>
            <router-link
              v-else-if="props.row.document_id && props.row.payment_type === 'Purchase'"
              :to="'/app/purchases/detail/' + props.row.document_id"
            >
              {{ props.row.document_ref }}
            </router-link>
            <span v-else>{{ props.row.document_ref || "-" }}</span>
          </span>
          <span v-else>
            {{ props.formattedRow[props.column.field] }}
          </span>
        </template>
      </vue-good-table>
    </b-card>

    <b-sidebar id="sidebar-payment-history-filter" :title="$t('Filter')" bg-variant="white" right shadow>
      <div class="px-3 py-2">
        <b-row>
          <b-col md="12">
            <b-form-group :label="$t('Customer')">
              <v-select
                v-model="Filter_customer"
                :reduce="label => label.value"
                :placeholder="$t('Choose_Customer')"
                :options="customers.map(item => ({ label: item.name, value: item.id }))"
              />
            </b-form-group>
          </b-col>

          <b-col md="12">
            <b-form-group :label="$t('Supplier')">
              <v-select
                v-model="Filter_supplier"
                :reduce="label => label.value"
                :placeholder="$t('Choose_Supplier')"
                :options="suppliers.map(item => ({ label: item.name, value: item.id }))"
              />
            </b-form-group>
          </b-col>

          <b-col md="12">
            <b-form-group :label="$t('Type')">
              <v-select
                v-model="Filter_type"
                :reduce="label => label.value"
                :placeholder="$t('PleaseSelect')"
                :options="[
                  { label: $t('All'), value: '' },
                  { label: $t('Sale'), value: 'Sale' },
                  { label: $t('Purchase'), value: 'Purchase' }
                ]"
                @input="onTypeFilterChange"
              />
            </b-form-group>
          </b-col>

          <b-col md="6" sm="12">
            <b-button @click="applyFilters()" variant="primary ripple m-1" size="sm" block>
              <i class="i-Filter-2"></i>
              {{ $t("Filter") }}
            </b-button>
          </b-col>
          <b-col md="6" sm="12">
            <b-button @click="Reset_Filter()" variant="danger ripple m-1" size="sm" block>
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
import NProgress from "nprogress";
import jsPDF from "jspdf";
import "jspdf-autotable";
import EthiopianDateRangePicker from "../../../../../components/common/EthiopianDateRangePicker.vue";
import Kenat, { toEC } from "kenat";

export default {
  metaInfo: {
    title: "Payment History"
  },
  components: { EthiopianDateRangePicker },
  data() {
    return {
      isLoading: true,
      serverParams: {
        sort: {
          field: "date",
          type: "desc"
        },
        page: 1,
        perPage: 10
      },
      limit: "10",
      search: "",
      totalRows: 0,
      rows: [],
      customers: [],
      suppliers: [],
      Filter_customer: "",
      Filter_supplier: "",
      Filter_type: "",
      startDate: "",
      endDate: "",
      today_mode: true,
      dateRange: {
        startDate: "",
        endDate: ""
      }
    };
  },
  computed: {
    columns() {
      return [
        { label: this.$t("date"), field: "date", tdClass: "text-left", thClass: "text-left" },
        { label: this.$t("Reference"), field: "Ref", tdClass: "text-left", thClass: "text-left" },
        { label: this.$t("Type"), field: "payment_type", tdClass: "text-left", thClass: "text-left" },
        { label: this.$t("Customer") + "/" + this.$t("Supplier"), field: "party_name", tdClass: "text-left", thClass: "text-left" },
        { label: this.$t("Sale") + "/" + this.$t("Purchase"), field: "document_ref", tdClass: "text-left", thClass: "text-left" },
        { label: this.$t("ModePaiement"), field: "Reglement", tdClass: "text-left", thClass: "text-left" },
        { label: this.$t("Amount"), field: "montant", type: "decimal", tdClass: "text-left", thClass: "text-left" }
      ];
    },
    excelColumns() {
      return [
        { label: this.$t("date"), field: "date" },
        { label: this.$t("Reference"), field: "Ref" },
        { label: this.$t("Type"), field: "payment_type" },
        { label: this.$t("Customer") + "/" + this.$t("Supplier"), field: "party_name" },
        { label: this.$t("Sale") + "/" + this.$t("Purchase"), field: "document_ref" },
        { label: this.$t("ModePaiement"), field: "Reglement" },
        { label: this.$t("Amount"), field: "montant" }
      ];
    }
  },
  methods: {
    Payment_PDF() {
      const pdf = new jsPDF("p", "pt");
      const body = this.rows.map(row => ({
        date: this.formatDate(row.date),
        Ref: row.Ref || "-",
        type: (row.payment_type || "-") + " (" + (row.party_type || "-") + ")",
        party_name: row.party_name || "-",
        document_ref: row.document_ref || "-",
        Reglement: row.Reglement || "-",
        montant: row.montant
      }));

      const columns = [
        { title: "Date", dataKey: "date" },
        { title: "Reference", dataKey: "Ref" },
        { title: "Type", dataKey: "type" },
        { title: "Party", dataKey: "party_name" },
        { title: "Document", dataKey: "document_ref" },
        { title: "Payment Method", dataKey: "Reglement" },
        { title: "Amount", dataKey: "montant" }
      ];

      pdf.autoTable(columns, body);
      pdf.text("Payment History", 40, 25);
      pdf.save("Payment_History.pdf");
    },
    normalizeFilterValues() {
      if (this.Filter_customer === null) this.Filter_customer = "";
      if (this.Filter_supplier === null) this.Filter_supplier = "";
      if (this.Filter_type === null) this.Filter_type = "";
    },
    onTypeFilterChange(value) {
      // Clear unrelated party filter when a specific payment type is selected.
      if (value === "Sale") {
        this.Filter_supplier = "";
      } else if (value === "Purchase") {
        this.Filter_customer = "";
      }
      this.normalizeFilterValues();
    },
    applyFilters() {
      this.normalizeFilterValues();
      this.updateParams({ page: 1 });
      this.Payment_History(1);
    },
    updateParams(newProps) {
      this.serverParams = Object.assign({}, this.serverParams, newProps);
    },
    onPageChange({ currentPage }) {
      if (this.serverParams.page !== currentPage) {
        this.updateParams({ page: currentPage });
        this.Payment_History(currentPage);
      }
    },
    onPerPageChange({ currentPerPage }) {
      if (this.limit !== currentPerPage) {
        this.limit = currentPerPage;
        this.updateParams({ page: 1, perPage: currentPerPage });
        this.Payment_History(1);
      }
    },
    onSortChange(params) {
      let field = params[0].field;
      if (field === "Ref") field = "payment_ref";
      else if (field === "Reglement") field = "payment_method";
      else if (field === "montant") field = "amount";

      this.updateParams({
        sort: {
          type: params[0].type,
          field: field
        }
      });
      this.Payment_History(this.serverParams.page);
    },
    onSearch(value) {
      this.search = value.searchTerm;
      this.Payment_History(this.serverParams.page);
    },
    Reset_Filter() {
      this.search = "";
      this.Filter_customer = "";
      this.Filter_supplier = "";
      this.Filter_type = "";
      this.updateParams({
        page: 1,
        sort: { field: "date", type: "desc" }
      });
      this.Payment_History(1);
    },
    Submit_filter_dateRange(range) {
      if (range && range.startDate && range.endDate) {
        this.startDate = range.startDate;
        this.endDate = range.endDate;
        this.dateRange = { ...range };
      }
      this.Payment_History(1);
    },
    get_data_loaded() {
      if (this.today_mode) {
        const today = new Date();
        const lastWeek = new Date();
        lastWeek.setDate(today.getDate() - 7);
        this.startDate = lastWeek.toISOString().slice(0, 10);
        this.endDate = today.toISOString().slice(0, 10);
        this.dateRange = { startDate: this.startDate, endDate: this.endDate };
      }
    },
    formatDate(dateString) {
      if (!dateString) return "-";
      try {
        let gYear;
        let gMonth;
        let gDay;
        if (typeof dateString === "string" && dateString.match(/^\d{4}-\d{2}-\d{2}/)) {
          const parts = dateString.split("T")[0].split("-");
          gYear = parseInt(parts[0], 10);
          gMonth = parseInt(parts[1], 10);
          gDay = parseInt(parts[2], 10);
        } else {
          const date = new Date(dateString);
          if (isNaN(date.getTime())) return "-";
          gYear = date.getUTCFullYear();
          gMonth = date.getUTCMonth() + 1;
          gDay = date.getUTCDate();
        }
        const eth = toEC(gYear, gMonth, gDay);
        const et = new Kenat({ year: eth.year, month: eth.month, day: eth.day });
        return et.format({ lang: "amharic", showWeekday: false, useGeez: false });
      } catch (e) {
        return "-";
      }
    },
    Payment_History(page) {
      NProgress.start();
      NProgress.set(0.1);
      this.normalizeFilterValues();
      this.get_data_loaded();

      axios
        .get(
          "report/payment_history?page=" +
            page +
            "&customer_id=" +
            encodeURIComponent(this.Filter_customer) +
            "&supplier_id=" +
            encodeURIComponent(this.Filter_supplier) +
            "&type=" +
            encodeURIComponent(this.Filter_type) +
            "&SortField=" +
            encodeURIComponent(this.serverParams.sort.field) +
            "&SortType=" +
            encodeURIComponent(this.serverParams.sort.type) +
            "&search=" +
            encodeURIComponent(this.search) +
            "&limit=" +
            encodeURIComponent(this.limit) +
            "&to=" +
            encodeURIComponent(this.endDate) +
            "&from=" +
            encodeURIComponent(this.startDate)
        )
        .then(response => {
          this.rows = response.data.payments;
          this.totalRows = response.data.totalRows;
          this.customers = response.data.customers || [];
          this.suppliers = response.data.suppliers || [];
          NProgress.done();
          this.isLoading = false;
          this.today_mode = false;
        })
        .catch(() => {
          NProgress.done();
          setTimeout(() => {
            this.isLoading = false;
            this.today_mode = false;
          }, 500);
        });
    }
  },
  created() {
    this.Payment_History(1);
  }
};
</script>

<style scoped>
.payment-history-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
}

@media (max-width: 767px) {
  .payment-history-actions {
    justify-content: center;
  }
}
</style>
