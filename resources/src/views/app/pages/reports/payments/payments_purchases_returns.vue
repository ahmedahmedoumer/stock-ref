<template>
  <div class="main-content">
    <breadcumb :page="$t('payments_Purchases_Return')" :folder="$t('Reports')"/>

    <div v-if="isLoading" class="loading_page spinner spinner-primary mr-3"></div>

     <b-col md="12" class="text-center" v-if="!isLoading">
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
        :group-options="{
          enabled: true,
          headerPosition: 'bottom',
        }"
        @on-page-change="onPageChange"
        @on-per-page-change="onPerPageChange"
        @on-sort-change="onSortChange"
        @on-search="onSearch"
        :search-options="{
        placeholder: $t('Search_this_table'),
        enabled: true,
      }"
        :pagination-options="{
        enabled: true,
        mode: 'records',
        nextLabel: 'next',
        prevLabel: 'prev',
      }"
        styleClass="table-hover tableOne vgt-table"
      >
        <div slot="table-actions" class="mt-2 mb-3">
          <b-button variant="outline-info ripple m-1" size="sm" v-b-toggle.sidebar-right>
            <i class="i-Filter-2"></i>
            {{ $t("Filter") }}
          </b-button>
          <b-button @click="Payment_PDF()" size="sm" variant="outline-success ripple m-1">
            <i class="i-File-Copy"></i> PDF
          </b-button>
           <vue-excel-xlsx
              class="btn btn-sm btn-outline-danger ripple m-1"
              :data="payments"
              :columns="columns"
              :file-name="'payments'"
              :file-type="'xlsx'"
              :sheet-name="'payments'"
              >
              <i class="i-File-Excel"></i> EXCEL
          </vue-excel-xlsx>
        </div>
        <template slot="table-row" slot-scope="props">
          <span v-if="props.column.field == 'date'">
            {{ formatDate(props.row.date) }}
          </span>
        </template>
      </vue-good-table>
    </b-card>

    <!-- Sidebar Filter -->
    <b-sidebar id="sidebar-right" :title="$t('Filter')" bg-variant="white" right shadow>
      <div class="px-3 py-2">
        <b-row>
        
          <!-- Reference -->
          <b-col md="12">
            <b-form-group :label="$t('Reference')">
              <b-form-input label="Reference" :placeholder="$t('Reference')" v-model="Filter_Ref"></b-form-input>
            </b-form-group>
          </b-col>

          <!-- Supplier  -->
          <b-col md="12">
            <b-form-group :label="$t('Supplier')">
              <v-select
                :reduce="label => label.value"
                :placeholder="$t('Choose_Supplier')"
                v-model="Filter_supplier"
                :options="suppliers.map(suppliers => ({label: suppliers.name, value: suppliers.id}))"
              />
            </b-form-group>
          </b-col>

          <!-- Returns  -->
          <b-col md="12">
            <b-form-group :label="$t('Return')">
              <v-select
                :reduce="label => label.value"
                :placeholder="$t('PleaseSelect')"
                v-model="Filter_return"
                :options="purchase_returns.map(purchase_returns => ({label: purchase_returns.Ref, value: purchase_returns.id}))"
              />
            </b-form-group>
          </b-col>

          <!-- Payment choice -->
          <b-col md="12">
            <b-form-group :label="$t('Paymentchoice')">
              <v-select
                v-model="Filter_Reg"
                :reduce="label => label.value"
                :placeholder="$t('PleaseSelect')"
                :options="
                          [
                          {label: 'Cash', value: 'Cash'},
                          {label: 'cheque', value: 'cheque'},
                          {label: 'TPE', value: 'tpe'},
                          {label: 'Western Union', value: 'Western Union'},
                          {label: 'bank transfer', value: 'bank transfer'},
                          {label: 'credit card', value: 'credit card'},
                          {label: 'other', value: 'other'},
                          ]"
              ></v-select>
            </b-form-group>
          </b-col>

          <b-col md="6" sm="12">
            <b-button
              @click="Payments_Purchase_returns(serverParams.page)"
              variant="primary ripple m-1"
              size="sm"
              block
            >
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
import EthiopianDateRangePicker from '../../../../../components/common/EthiopianDateRangePicker.vue';
import Kenat, { toEC } from 'kenat';

export default {
  metaInfo: {
    title: "Payments Purchase returns"
  },
  components: { EthiopianDateRangePicker },
  data() {
    return {
      isLoading: true,
      serverParams: {
        sort: {
          field: "id",
          type: "desc"
        },
        page: 1,
        perPage: 10
      },
      limit: "10",
      search: "",
      totalRows: "",
      Filter_supplier: "",
      Filter_Ref: "",
      Filter_return: "",
      Filter_Reg: "",
      payments: [],
      suppliers: [],
      rows: [{
          Reglement: 'Total',
         
          children: [
             
          ],
      },],
      purchase_returns: [],
      today_mode: true,
      startDate: "", 
      endDate: "", 
      dateRange: { 
       startDate: "", 
       endDate: "" 
      },
    };
  },

  computed: {
    columns() {
      return [
        {
          label: this.$t("date"),
          field: "date",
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
          label: this.$t("Return"),
          field: "Ref_return",
          tdClass: "text-left",
          thClass: "text-left"
        },
        {
          label: this.$t("Supplier"),
          field: "provider_name",
          tdClass: "text-left",
          thClass: "text-left"
        },
        {
          label: this.$t("ModePaiement"),
          field: "Reglement",
          tdClass: "text-left",
          thClass: "text-left"
        },
        {
          label: this.$t("Amount"),
          field: "montant",
          type: "decimal",
          headerField: this.sumCount,
          tdClass: "text-left",
          thClass: "text-left"
        }
      ];
    }
  },

  methods: {

    sumCount(rowObj) {
     
    	let sum = 0;
      for (let i = 0; i < rowObj.children.length; i++) {
        sum += rowObj.children[i].montant;
      }
      return sum;
    },

    //---- update Params Table
    updateParams(newProps) {
      this.serverParams = Object.assign({}, this.serverParams, newProps);
    },

    //---- Event Page Change
    onPageChange({ currentPage }) {
      if (this.serverParams.page !== currentPage) {
        this.updateParams({ page: currentPage });
        this.Payments_Purchase_returns(currentPage);
      }
    },

    //---- Event Per Page Change
    onPerPageChange({ currentPerPage }) {
      if (this.limit !== currentPerPage) {
        this.limit = currentPerPage;
        this.updateParams({ page: 1, perPage: currentPerPage });
        this.Payments_Purchase_returns(1);
      }
    },

    //---- Event on Sort Change
    onSortChange(params) {
      let field = "";
      if (params[0].field == "Ref_return") {
        field = "purchase_return_id";
      } else {
        field = params[0].field;
      }
      this.updateParams({
        sort: {
          type: params[0].type,
          field: field
        }
      });
      this.Payments_Purchase_returns(this.serverParams.page);
    },

    //------ Event Search

    onSearch(value) {
      this.search = value.searchTerm;
      this.Payments_Purchase_returns(this.serverParams.page);
    },

    //------ Reset Filter
    Reset_Filter() {
      this.search = "";
      this.Filter_supplier = "";
      this.Filter_Ref = "";
      this.Filter_return = "";
      this.Filter_Reg = "";
      this.Payments_Purchase_returns(this.serverParams.page);
    },

    //---------------------------------------- Set To Strings-------------------------\\
    setToStrings() {
      // Simply replaces null values with strings=''
      if (this.Filter_supplier === null) {
        this.Filter_supplier = "";
      } else if (this.Filter_return === null) {
        this.Filter_return = "";
      }
    },

    //------------------------------Format Date to Ethiopian -------------------------\\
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

    //------------------------ Payments Returns Supplier PDF -----------------------\\
    Payment_PDF() {
      var self = this;

      let pdf = new jsPDF("p", "pt");
      let columns = [
        { title: "Date", dataKey: "date" },
        { title: "Ref", dataKey: "Ref" },
        { title: "Return", dataKey: "Ref_return" },
        { title: "Supplier", dataKey: "provider_name" },
        { title: "Paid by", dataKey: "Reglement" },
        { title: "Amount", dataKey: "montant" }
      ];
      pdf.autoTable(columns, self.payments);
      pdf.text("Payments Purchase Returns", 40, 25);
      pdf.save("Payments_Purchase_returns.pdf");
    },

    //----------------------------- Submit Date Picker -------------------\\
    Submit_filter_dateRange(range) {
      var self = this;
      if (range && range.startDate && range.endDate) {
        self.startDate = range.startDate;
        self.endDate = range.endDate;
        self.dateRange = { ...range };
      }
      self.Payments_Purchase_returns(1);
    },


    get_data_loaded() {
      var self = this;
      if (self.today_mode) {
        let today = new Date();
        let lastWeek = new Date();
        lastWeek.setDate(today.getDate() - 7);
        
        self.startDate = lastWeek.toISOString().slice(0, 10);
        self.endDate = today.toISOString().slice(0, 10);

        self.dateRange = {
          startDate: self.startDate,
          endDate: self.endDate
        };
      }
    },

    //-------------------------------- Get All Payments Purchase returns ---------------------\\
    Payments_Purchase_returns(page) {
      // Start the progress bar.
      NProgress.start();
      NProgress.set(0.1);
      this.setToStrings();
      this.get_data_loaded();

      axios
        .get(
          "payment/returns_purchase?page=" +
            page +
            "&Ref=" +
            this.Filter_Ref +
            "&provider_id=" +
            this.Filter_supplier +
            "&purchase_return_id=" +
            this.Filter_return +
            "&Reglement=" +
            this.Filter_Reg +
            "&SortField=" +
            this.serverParams.sort.field +
            "&SortType=" +
            this.serverParams.sort.type +
            "&search=" +
            this.search +
            "&limit=" +
            this.limit +
            "&to=" +
            this.endDate +
            "&from=" +
            this.startDate
        )

        .then(response => {
          this.payments = response.data.payments;
          this.suppliers = response.data.suppliers;
          this.purchase_returns = response.data.purchase_returns;
          this.totalRows = response.data.totalRows;
          this.rows[0].children = this.payments;
          // Complete the animation of theprogress bar.
          NProgress.done();
          this.isLoading = false;
          this.today_mode = false;
        })
        .catch(response => {
          // Complete the animation of theprogress bar.
          NProgress.done();
          setTimeout(() => {
            this.isLoading = false;
            this.today_mode = false;
          }, 500);
        });
    }
  },

  //----------------------------- Created function-------------------\\
  created: function() {
    this.Payments_Purchase_returns(1);
  }
};
</script>