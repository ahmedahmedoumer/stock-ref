<template>
  <div class="main-content">
    <breadcumb :page="$t('Commission_Report')" :folder="$t('Reports')"/>

    <div v-if="isLoading" class="loading_page spinner spinner-primary mr-3"></div>

    <b-card v-if="!isLoading && !isCommissionAllowed" class="wrapper">
      <b-alert variant="warning" show>
        <h4 class="alert-heading">{{ $t('Commission_Not_Allowed') }}</h4>
        <p>{{ $t('Commission_feature_is_disabled_in_settings') }}</p>
      </b-alert>
    </b-card>

    <b-card v-if="!isLoading && isCommissionAllowed" class="wrapper">
      <!-- Filter Button - Prominent Position -->
      <div class="mb-3 d-flex justify-content-end">
        <b-button variant="outline-info ripple" size="sm" v-b-toggle.sidebar-right>
          <i class="i-Filter-2"></i>
          {{ $t("Filter") }}
        </b-button>
      </div>

      <!-- Summary Cards -->
      <b-row class="mb-4">
        <b-col cols="12" sm="6" lg="4" class="mb-3">
          <b-card class="text-center border-primary h-100">
            <div class="d-flex align-items-center justify-content-center flex-column flex-sm-row">
              <i class="i-Money-Bag text-primary mb-2 mb-sm-0 mr-sm-3" style="font-size: 2.5rem;"></i>
              <div class="text-center text-sm-left">
                <h6 class="text-muted mb-1">{{ $t('Total_Earned') }}</h6>
                <h4 class="mb-0 font-weight-bold text-primary">{{ formatCurrency(totalSummary.total_earned) }}</h4>
              </div>
            </div>
          </b-card>
        </b-col>
        <b-col cols="12" sm="6" lg="4" class="mb-3">
          <b-card class="text-center border-success h-100">
            <div class="d-flex align-items-center justify-content-center flex-column flex-sm-row">
              <i class="i-Check text-success mb-2 mb-sm-0 mr-sm-3" style="font-size: 2.5rem;"></i>
              <div class="text-center text-sm-left">
                <h6 class="text-muted mb-1">{{ $t('Total_Paid') }}</h6>
                <h4 class="mb-0 font-weight-bold text-success">{{ formatCurrency(totalSummary.total_paid) }}</h4>
              </div>
            </div>
          </b-card>
        </b-col>
        <b-col cols="12" sm="6" lg="4" class="mb-3">
          <b-card class="text-center border-warning h-100">
            <div class="d-flex align-items-center justify-content-center flex-column flex-sm-row">
              <i class="i-Clock text-warning mb-2 mb-sm-0 mr-sm-3" style="font-size: 2.5rem;"></i>
              <div class="text-center text-sm-left">
                <h6 class="text-muted mb-1">{{ $t('Total_Due') }}</h6>
                <h4 class="mb-0 font-weight-bold text-warning">{{ formatCurrency(totalSummary.total_due) }}</h4>
              </div>
            </div>
          </b-card>
        </b-col>
      </b-row>

      <!-- Summary Table -->
      <b-card header-bg-variant="light">
        <template #header>
          <div class="d-flex justify-content-between align-items-center">
            <h5 class="mb-0">
              <i class="i-Bar-Chart mr-2"></i>
              {{ $t('Commission_Summary') }}
            </h5>
            <div>
              <b-button variant="outline-info ripple m-1" size="sm" v-b-toggle.sidebar-right>
                <i class="i-Filter-2"></i>
                {{ $t("Filter") }}
              </b-button>
              <b-button variant="success ripple m-1" size="sm" @click="exportCsv">
                <i class="i-File-Excel"></i>
                {{ $t('Export_CSV') }}
              </b-button>
            </div>
          </div>
        </template>
        <div class="table-responsive">
          <vue-good-table
            :columns="columns"
            :rows="commissions"
            :search-options="{
              enabled: true,
              placeholder: $t('Search_this_table'),
            }"
            :pagination-options="{
              enabled: true,
              mode: 'records',
              nextLabel: $t('Next'),
              prevLabel: $t('Previous'),
            }"
            styleClass="tableOne table-hover vgt-table"
          >
          <template slot="table-row" slot-scope="props">
            <span v-if="props.column.field === 'user_name'" class="font-weight-medium">
              {{ props.row.user_name }}
            </span>
            <span v-else-if="props.column.field === 'total_earned'" class="text-primary font-weight-bold">
              {{ formatCurrency(props.row.total_earned) }}
            </span>
            <span v-else-if="props.column.field === 'total_paid'" class="text-success font-weight-bold">
              {{ formatCurrency(props.row.total_paid) }}
            </span>
            <span v-else-if="props.column.field === 'total_due'" class="text-warning font-weight-bold">
              {{ formatCurrency(props.row.total_due) }}
            </span>
            <span v-else-if="props.column.field === 'actions'">
              <b-button
                variant="outline-primary"
                size="sm"
                @click="viewDetails(props.row.user_id)"
                class="mr-1"
              >
                <i class="i-Eye"></i> {{ $t('View_Details') }}
              </b-button>
            </span>
          </template>
        </vue-good-table>
        </div>
      </b-card>

      <!-- Filter Sidebar -->
      <b-sidebar id="sidebar-right" :title="$t('Filter')" bg-variant="white" right shadow>
        <div class="px-3 py-3">
          <b-row>
            <!-- Date From -->
            <b-col md="12" class="mb-3">
              <b-form-group :label="$t('Date_From')">
                <EthiopianDatePicker
                  v-model="filters.date_from"
                  :placeholder="$t('Date_From')"
                />
              </b-form-group>
            </b-col>

            <!-- Date To -->
            <b-col md="12" class="mb-3">
              <b-form-group :label="$t('Date_To')">
                <EthiopianDatePicker
                  v-model="filters.date_to"
                  :placeholder="$t('Date_To')"
                />
              </b-form-group>
            </b-col>

            <!-- User -->
            <b-col md="12" class="mb-3" v-if="isAdmin">
              <b-form-group :label="$t('User')">
                <v-select
                  v-model="filters.user_id"
                  :reduce="label => label.value"
                  :placeholder="$t('Choose_User')"
                  :options="users.map(u => ({label: u.firstname + ' ' + u.lastname, value: u.id}))"
                  :clearable="true"
                />
              </b-form-group>
            </b-col>

            <!-- Product -->
            <b-col md="12" class="mb-3">
              <b-form-group :label="$t('Product')">
                <v-select
                  v-model="filters.product_id"
                  :reduce="label => label.value"
                  :placeholder="$t('Choose_Product')"
                  :options="products.map(p => ({label: p.name, value: p.id}))"
                  :clearable="true"
                />
              </b-form-group>
            </b-col>

            <!-- Status -->
            <b-col md="12" class="mb-3">
              <b-form-group :label="$t('Status')">
                <v-select
                  v-model="filters.status"
                  :reduce="label => label.value"
                  :placeholder="$t('Choose_Status')"
                  :options="statusOptionsComputed"
                  :clearable="true"
                />
              </b-form-group>
            </b-col>

            <!-- Action Buttons -->
            <b-col md="6" sm="12" class="mb-2">
              <b-button
                @click="loadCommissions"
                variant="primary"
                size="sm"
                block
                class="ripple m-1"
              >
                <i class="i-Filter-2"></i>
                {{ $t("Apply_Filters") }}
              </b-button>
            </b-col>
            <b-col md="6" sm="12" class="mb-2">
              <b-button
                @click="resetFilters"
                variant="danger"
                size="sm"
                block
                class="ripple m-1"
              >
                <i class="i-Power-2"></i>
                {{ $t("Reset") }}
              </b-button>
            </b-col>
          </b-row>
        </div>
      </b-sidebar>
    </b-card>
  </div>
</template>

<script>
import EthiopianDatePicker from '../../../../components/common/EthiopianDatePicker.vue';

export default {
  metaInfo: {
    title: "Commission Report"
  },
  components: {
    EthiopianDatePicker
  },
  data() {
    return {
      isLoading: true,
      isAdmin: false,
      isCommissionAllowed: false,
      commissions: [],
      users: [],
      products: [],
      totalSummary: {
        total_earned: 0,
        total_paid: 0,
        total_due: 0,
      },
      filters: {
        date_from: '',
        date_to: '',
        user_id: null,
        product_id: null,
        status: '',
      },
      statusOptions: [],
    };
  },
  computed: {
    statusOptionsComputed() {
      return [
        { label: this.$t('All'), value: '' },
        { label: this.$t('Unpaid'), value: 'unpaid' },
        { label: this.$t('Partial'), value: 'partial' },
        { label: this.$t('Paid'), value: 'paid' },
      ];
    },
    columns() {
      return [
        {
          label: this.$t('User'),
          field: 'user_name',
          tdClass: 'text-left',
          thClass: 'text-left',
        },
        {
          label: this.$t('Total_Earned'),
          field: 'total_earned',
          type: 'number',
          tdClass: 'text-right',
          thClass: 'text-right',
          formatFn: (value) => this.formatCurrency(value),
        },
        {
          label: this.$t('Total_Paid'),
          field: 'total_paid',
          type: 'number',
          tdClass: 'text-right',
          thClass: 'text-right',
          formatFn: (value) => this.formatCurrency(value),
        },
        {
          label: this.$t('Total_Due'),
          field: 'total_due',
          type: 'number',
          tdClass: 'text-right',
          thClass: 'text-right',
          formatFn: (value) => this.formatCurrency(value),
        },
        {
          label: this.$t('Actions'),
          field: 'actions',
          sortable: false,
          tdClass: 'text-center',
          thClass: 'text-center',
        },
      ];
    },
  },
  methods: {
    loadCommissions() {
      this.isLoading = true;
      let url = 'commissions/summary?';
      if (this.filters.date_from) {
        url += 'date_from=' + this.filters.date_from + '&';
      }
      if (this.filters.date_to) {
        url += 'date_to=' + this.filters.date_to + '&';
      }
      if (this.filters.user_id) {
        url += 'user_id=' + this.filters.user_id + '&';
      }
      if (this.filters.product_id) {
        url += 'product_id=' + this.filters.product_id + '&';
      }
      if (this.filters.status) {
        url += 'status=' + this.filters.status + '&';
      }

      axios
        .get(url)
        .then(response => {
          this.commissions = response.data.commissions;
          this.isAdmin = response.data.is_admin;
          
          // Calculate total summary
          this.totalSummary = {
            total_earned: this.commissions.reduce((sum, c) => sum + (parseFloat(c.total_earned) || 0), 0),
            total_paid: this.commissions.reduce((sum, c) => sum + (parseFloat(c.total_paid) || 0), 0),
            total_due: this.commissions.reduce((sum, c) => sum + (parseFloat(c.total_due) || 0), 0),
          };
          
          this.isLoading = false;
        })
        .catch(error => {
          this.isLoading = false;
          this.makeToast('danger', this.$t('InvalidData'), this.$t('Failed'));
        });
    },
    loadUsers() {
      axios
        .get('users')
        .then(response => {
          this.users = response.data.users;
        })
        .catch(error => {
          console.error('Error loading users:', error);
        });
    },
    loadProducts() {
      axios
        .get('products?limit=-1')
        .then(response => {
          this.products = response.data.products || [];
        })
        .catch(error => {
          console.error('Error loading products:', error);
        });
    },
    viewDetails(userId) {
      this.$router.push({
        name: 'commission_user_details',
        params: { userId: userId },
        query: this.filters
      });
    },
    exportCsv() {
      let url = 'commissions/export/csv?';
      if (this.filters.date_from) {
        url += 'date_from=' + this.filters.date_from + '&';
      }
      if (this.filters.date_to) {
        url += 'date_to=' + this.filters.date_to + '&';
      }
      if (this.filters.user_id) {
        url += 'user_id=' + this.filters.user_id + '&';
      }
      if (this.filters.product_id) {
        url += 'product_id=' + this.filters.product_id + '&';
      }
      if (this.filters.status) {
        url += 'status=' + this.filters.status + '&';
      }

      window.open(url, '_blank');
    },
    resetFilters() {
      this.filters = {
        date_from: '',
        date_to: '',
        user_id: null,
        product_id: null,
        status: '',
      };
      this.loadCommissions();
    },
    formatCurrency(value) {
      return parseFloat(value).toFixed(2);
    },
    makeToast(variant, msg, title) {
      this.$root.$bvToast.toast(msg, {
        title: title,
        variant: variant,
        solid: true
      });
    },
    //---------------------------------- Get SETTINGS ----------------\\
    Get_Settings() {
      axios
        .get("get_Settings_data")
        .then(response => {
          if (response.data && response.data.settings) {
            const settings = response.data.settings;
            // Convert to boolean - handle number 1, string "1", boolean true
            this.isCommissionAllowed = !!(settings.is_commission_allowed == 1 || settings.is_commission_allowed === true || settings.is_commission_allowed === '1' || settings.is_commission_allowed === 1);
            
            // Only load commission data if commission is allowed
            if (this.isCommissionAllowed) {
              this.loadCommissions();
              this.loadUsers();
              this.loadProducts();
            } else {
              this.isLoading = false;
            }
          } else {
            this.isCommissionAllowed = false;
            this.isLoading = false;
          }
        })
        .catch(error => {
          this.isCommissionAllowed = false;
          this.isLoading = false;
        });
    },
  },
  created() {
    this.Get_Settings();
  }
};
</script>

<style scoped>
/* Consistent font styling - minimized for better readability */
.main-content {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  font-size: 0.9rem;
}

.main-content h1, .main-content h2, .main-content h3, .main-content h4, .main-content h5, .main-content h6 {
  font-size: 1rem;
  font-weight: 600;
}

.main-content .card-title,
.main-content .card-header h5 {
  font-size: 0.95rem;
  font-weight: 600;
}

.main-content p, .main-content span, .main-content div {
  font-size: 0.875rem;
}

.main-content .table {
  font-size: 0.85rem;
}

/* Responsive table wrapper */
.table-responsive {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

/* Ensure cards stack properly on mobile */
@media (max-width: 576px) {
  .h-100 {
    min-height: auto !important;
  }
  
  /* Make buttons full width on mobile */
  .w-100 {
    width: 100% !important;
  }
}

/* Adjust icon sizes on smaller screens */
@media (max-width: 768px) {
  .i-Money-Bag,
  .i-Check,
  .i-Clock {
    font-size: 2rem !important;
  }
}

/* Ensure filter card header is responsive */
@media (max-width: 576px) {
  .card-header h5 {
    font-size: 1rem;
  }
}

/* Table responsive adjustments */
@media (max-width: 768px) {
  .vgt-table {
    font-size: 0.875rem;
  }
  
  .vgt-table th,
  .vgt-table td {
    padding: 0.5rem;
  }
}

/* Button spacing on mobile */
@media (max-width: 576px) {
  .gap-2 > * {
    margin-bottom: 0.5rem;
  }
  
  .gap-2 > *:last-child {
    margin-bottom: 0;
  }
}

/* Sidebar styling for consistent background and fields */
::v-deep .b-sidebar {
  background-color: #ffffff !important;
}

::v-deep .b-sidebar-body {
  background-color: #ffffff !important;
  padding: 1rem !important;
}

::v-deep .b-sidebar-header {
  background-color: #ffffff !important;
  border-bottom: 1px solid #e9ecef;
  padding: 1rem;
}

::v-deep .b-sidebar-body .form-group label {
  color: #495057;
  font-weight: 500;
  margin-bottom: 0.5rem;
}

::v-deep .b-sidebar-body .form-control,
::v-deep .b-sidebar-body .v-select .vs__dropdown-toggle {
  background-color: #ffffff;
  border: 1px solid #ced4da;
  border-radius: 0.25rem;
  padding: 0.375rem 0.75rem;
  color: #495057;
}

::v-deep .b-sidebar-body .form-control:focus,
::v-deep .b-sidebar-body .v-select .vs__dropdown-toggle:focus {
  border-color: #80bdff;
  outline: 0;
  box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
}

::v-deep .b-sidebar-body .v-select .vs__dropdown-menu {
  background-color: #ffffff;
  border: 1px solid #ced4da;
}

/* Sidebar responsive adjustments */
@media (max-width: 576px) {
  ::v-deep .b-sidebar-header {
    padding: 0.75rem;
  }
  
  ::v-deep .b-sidebar-body {
    padding: 0.75rem !important;
  }
}

/* Table header buttons responsive */
@media (max-width: 768px) {
  .d-flex.justify-content-between {
    flex-direction: column;
    gap: 0.5rem;
  }
  
  .d-flex.justify-content-between > div:last-child {
    width: 100%;
    display: flex;
    justify-content: flex-start;
    flex-wrap: wrap;
  }
  
  .d-flex.justify-content-between > div:last-child .btn {
    flex: 1;
    min-width: auto;
  }
}
</style>

