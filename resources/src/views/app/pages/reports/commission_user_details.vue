<template>
  <div class="main-content">
    <breadcumb :page="$t('Commission_Details')" :folder="$t('Reports')"/>

    <div v-if="isLoading" class="loading_page spinner spinner-primary mr-3"></div>

    <b-card v-if="!isLoading && !isCommissionAllowed" class="wrapper">
      <b-alert variant="warning" show>
        <h4 class="alert-heading">{{ $t('Commission_Not_Allowed') }}</h4>
        <p>{{ $t('Commission_feature_is_disabled_in_settings') }}</p>
      </b-alert>
      <b-button variant="outline-secondary" @click="$router.go(-1)" class="mt-3">
        <i class="i-Arrow-Left"></i> {{ $t('Back') }}
      </b-button>
    </b-card>

    <b-card v-if="!isLoading && isCommissionAllowed" class="wrapper">
      <!-- Back Button -->
      <b-button variant="outline-secondary" @click="$router.go(-1)" class="mb-3">
        <i class="i-Arrow-Left"></i> {{ $t('Back') }}
      </b-button>

      <!-- User Info Card -->
      <b-card class="mb-4" v-if="user" header-bg-variant="light">
        <template #header>
          <h5 class="mb-0">
            <i class="i-User mr-2"></i>
            {{ $t('User') }} {{ $t('Information') }}
          </h5>
        </template>
        <div class="d-flex align-items-center">
          <div class="user-avatar mr-3">
              <i class="i-User text-primary" style="font-size: 2rem;"></i>
          </div>
          <div>
            <h5 class="mb-1 font-weight-bold">{{ user.firstname }} {{ user.lastname }}</h5>
            <p class="text-muted mb-0">
              <i class="i-Envelope mr-1"></i>
              {{ user.email }}
            </p>
          </div>
        </div>
      </b-card>

      <!-- Summary Cards -->
      <b-row class="mb-4">
        <b-col cols="12" sm="6" lg="4" class="mb-3">
          <b-card class="text-center border-primary h-100">
            <div class="d-flex align-items-center justify-content-center flex-column flex-sm-row">
              <i class="i-Money-Bag text-primary mb-2 mb-sm-0 mr-sm-3" style="font-size: 2rem;"></i>
              <div class="text-center text-sm-left">
                <h6 class="text-muted mb-1 small">{{ $t('Total_Earned') }}</h6>
                <h5 class="mb-0 font-weight-bold text-primary">{{ formatCurrency(summary.total_earned) }}</h5>
              </div>
            </div>
          </b-card>
        </b-col>
        <b-col cols="12" sm="6" lg="4" class="mb-3">
          <b-card class="text-center border-success h-100">
            <div class="d-flex align-items-center justify-content-center flex-column flex-sm-row">
              <i class="i-Check text-success mb-2 mb-sm-0 mr-sm-3" style="font-size: 2rem;"></i>
              <div class="text-center text-sm-left">
                <h6 class="text-muted mb-1 small">{{ $t('Total_Paid') }}</h6>
                <h5 class="mb-0 font-weight-bold text-success">{{ formatCurrency(summary.total_paid) }}</h5>
              </div>
            </div>
          </b-card>
        </b-col>
        <b-col cols="12" sm="6" lg="4" class="mb-3">
          <b-card class="text-center border-warning h-100">
            <div class="d-flex align-items-center justify-content-center flex-column flex-sm-row">
              <i class="i-Clock text-warning mb-2 mb-sm-0 mr-sm-3" style="font-size: 2rem;"></i>
              <div class="text-center text-sm-left">
                <h6 class="text-muted mb-1 small">{{ $t('Total_Due') }}</h6>
                <h5 class="mb-0 font-weight-bold text-warning">{{ formatCurrency(summary.total_due) }}</h5>
              </div>
            </div>
          </b-card>
        </b-col>
      </b-row>

      <!-- Breakdown By Product -->
      <b-card class="mb-4" header-bg-variant="light">
        <template #header>
          <div class="d-flex justify-content-between align-items-center">
            <h5 class="mb-0">
              <i class="i-Bar-Chart mr-2"></i>
              {{ $t('Breakdown_By_Product') }}
            </h5>
            <b-button variant="outline-info ripple" size="sm" v-b-toggle.sidebar-right>
              <i class="i-Filter-2"></i>
              {{ $t("Filter") }}
            </b-button>
          </div>
        </template>
        <div class="table-responsive">
          <vue-good-table
            :columns="productColumns"
            :rows="productBreakdown"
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
          />
        </div>
      </b-card>

      <!-- Detailed Sale-Level View -->
      <b-card header-bg-variant="light">
        <template #header>
          <div class="d-flex justify-content-between align-items-center flex-wrap">
            <h5 class="mb-0">
              <i class="i-File-Horizontal-Text mr-2"></i>
              {{ $t('Detailed_Sale_Level_View') }}
            </h5>
            <b-button
              v-if="isAdmin"
              variant="primary"
              size="sm"
              @click="showPaymentModal = true"
              :disabled="selectedCommissions.length === 0"
              class="mt-2 mt-md-0"
            >
              <i class="i-Money-Bag"></i> {{ $t('Mark_Payment') }}
            </b-button>
          </div>
        </template>
        <div class="table-responsive">
          <vue-good-table
            :columns="detailColumns"
            :rows="detailedView"
            :select-options="{
              enabled: isAdmin,
              selectOnCheckboxOnly: true,
            }"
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
            @on-select-all="onSelectAll"
            @on-selection-change="onSelectionChange"
            styleClass="tableOne table-hover vgt-table"
          >
            <template slot="table-row" slot-scope="props">
              <span v-if="props.column.field === 'date'">
                {{ formatDate(props.row.date) }}
              </span>
              <span v-else-if="props.column.field === 'status'">
                <span
                  v-if="props.row.status === 'paid'"
                  class="badge badge-outline-success"
                >{{ $t('Paid') }}</span>
                <span
                  v-else-if="props.row.status === 'partial'"
                  class="badge badge-outline-primary"
                >{{ $t('Partial') }}</span>
                <span
                  v-else
                  class="badge badge-outline-warning"
                >{{ $t('Unpaid') }}</span>
              </span>
              <span v-else-if="props.column.field === 'actions' && isAdmin">
                <a
                  title="Create Payment"
                  class="cursor-pointer mr-2"
                  v-b-tooltip.hover
                  :title="$t('Create_Payment')"
                  @click="createPayment(props.row)"
                  :class="{'text-muted': props.row.status === 'paid' && props.row.paid_amount >= props.row.commission_amount}"
                  :style="props.row.status === 'paid' && props.row.paid_amount >= props.row.commission_amount ? 'pointer-events: none; opacity: 0.5;' : ''"
                >
                  <i class="i-Money-Bag text-25 text-primary"></i>
                </a>
                <a
                  title="Edit"
                  class="cursor-pointer mr-2"
                  v-b-tooltip.hover
                  :title="$t('Edit_Quantity')"
                  @click="editQuantity(props.row)"
                >
                  <i class="i-Edit text-25 text-success"></i>
                </a>
                <a
                  title="Delete"
                  class="cursor-pointer"
                  v-b-tooltip.hover
                  :title="$t('Delete')"
                  @click="confirmDelete(props.row)"
                  :class="{'text-muted': props.row.status === 'paid' && props.row.paid_amount >= props.row.commission_amount}"
                  :style="props.row.status === 'paid' && props.row.paid_amount >= props.row.commission_amount ? 'pointer-events: none; opacity: 0.5;' : ''"
                >
                  <i class="i-Close-Window text-25 text-danger"></i>
                </a>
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
                @click="loadDetails"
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

      <!-- Single Commission Payment Modal -->
      <b-modal
        id="create-payment-modal"
        :title="$t('Create_Payment')"
        size="lg"
        @ok="processSinglePayment"
        :ok-title="$t('Save')"
        :cancel-title="$t('Cancel')"
      >
        <div v-if="singlePaymentCommission">
          <b-card class="mb-3 border-left-primary">
            <h6 class="mb-3">{{ $t('Commission_Details') }}</h6>
            <div class="row">
              <div class="col-md-6 mb-2">
                <p class="mb-1">
                  <strong>{{ $t('Sale_Ref') }}:</strong> 
                  <span class="text-primary">{{ singlePaymentCommission.sale_ref }}</span>
                </p>
              </div>
              <div class="col-md-6 mb-2">
                <p class="mb-1">
                  <strong>{{ $t('Product') }}:</strong> 
                  <span class="text-info">{{ singlePaymentCommission.product_name }}</span>
                </p>
              </div>
              <div class="col-md-6 mb-2">
                <p class="mb-1">
                  <strong>{{ $t('Commission_Amount') }}:</strong> 
                  <span class="font-weight-bold text-primary">{{ formatCurrency(singlePaymentCommission.commission_amount) }}</span>
                </p>
              </div>
              <div class="col-md-6 mb-2">
                <p class="mb-1">
                  <strong>{{ $t('Already_Paid') }}:</strong> 
                  <span class="font-weight-bold text-success">{{ formatCurrency(singlePaymentCommission.paid_amount) }}</span>
                </p>
              </div>
              <div class="col-md-12 mb-3">
                <p class="mb-1">
                  <strong>{{ $t('Total_Unpaid') }}:</strong> 
                  <span class="font-weight-bold text-warning" style="font-size: 1.1rem;">
                    {{ formatCurrency(singlePaymentCommission.commission_amount - singlePaymentCommission.paid_amount) }}
                  </span>
                </p>
              </div>
            </div>
          </b-card>

          <b-form-group :label="$t('Payment_Amount') + ' *'">
            <b-form-input
              type="number"
              step="0.01"
              :min="0"
              :max="singlePaymentCommission.commission_amount - singlePaymentCommission.paid_amount"
              v-model.number="singlePaymentAmount"
              :placeholder="$t('Enter_payment_amount')"
            ></b-form-input>
            <small class="form-text text-muted">
              {{ $t('Maximum_payment') }}: {{ formatCurrency(singlePaymentCommission.commission_amount - singlePaymentCommission.paid_amount) }}
            </small>
          </b-form-group>

          <!-- Expense Creation (Always enabled, auto-created) -->
          <b-card class="mt-3">
            <h6 class="mb-3">{{ $t('Expense_Information') }}</h6>
            <b-alert variant="info" show class="mb-3">
              <i class="i-Info"></i> {{ $t('Expense_will_be_created_automatically') }}
            </b-alert>
            <b-row>
              <b-col md="6">
                <b-form-group :label="$t('warehouse')">
                  <b-form-input 
                    :value="singlePaymentWarehouse" 
                    readonly
                    class="bg-light"
                  ></b-form-input>
                  <small class="form-text text-muted">
                    {{ $t('Warehouse_from_sale') }}
                  </small>
                </b-form-group>
              </b-col>
              <b-col md="6">
                <b-form-group :label="$t('Payment_Method') + ' *'">
                  <v-select
                    v-model="singlePaymentData.payment_method"
                    :reduce="label => label.value"
                    :placeholder="$t('Choose_Payment_Method')"
                    :options="paymentMethodOptions"
                    :clearable="false"
                  />
                </b-form-group>
              </b-col>
              <b-col md="12" v-if="singlePaymentData.payment_method === 'bank transfer'">
                <b-form-group :label="$t('Bank_Account') + ' *'">
                  <v-select
                    v-model="singlePaymentData.bank_account_id"
                    :reduce="label => label.value"
                    :placeholder="$t('Choose_Bank_Account')"
                    :options="bankAccounts.map(b => ({label: b.account_number + ' - ' + b.account_name + ' (Balance: ' + formatCurrency(b.balance) + ')', value: b.id}))"
                    :clearable="false"
                  />
                </b-form-group>
              </b-col>
              <b-col md="12" v-if="singlePaymentData.payment_method === 'bank transfer'">
                <b-form-group :label="$t('Receipt') + ' (' + $t('Optional') + ')'">
                  <b-form-file
                    v-model="singlePaymentReceiptFile"
                    :placeholder="$t('Choose_file')"
                    drop-placeholder="Drop file here..."
                    accept="image/*,.pdf"
                    :browse-text="$t('Browse')"
                  ></b-form-file>
                  <small class="form-text text-muted">
                    {{ $t('Max_file_size') }}: 1MB. {{ $t('Allowed_types') }}: JPEG, JPG, PNG, GIF, WEBP, PDF
                  </small>
                </b-form-group>
              </b-col>
            </b-row>
          </b-card>
        </div>
      </b-modal>

      <!-- Payment Modal (Multiple Commissions) -->
      <b-modal
        v-model="showPaymentModal"
        :title="$t('Mark_Commission_Payment')"
        size="lg"
        @ok="processPayment"
        @cancel="resetPaymentForm"
        :ok-title="$t('Save')"
        :cancel-title="$t('Cancel')"
      >
        <!-- Total Unpaid Summary -->
        <b-card class="mb-3 border-warning" v-if="selectedCommissions.length > 0">
          <div class="d-flex justify-content-between align-items-center">
            <div>
              <h6 class="mb-1">{{ $t('Total_Unpaid_Commissions') }}</h6>
              <h4 class="mb-0 font-weight-bold text-warning">
                {{ formatCurrency(totalUnpaidAmount) }}
              </h4>
            </div>
            <i class="i-Money-Bag text-warning" style="font-size: 2rem;"></i>
          </div>
        </b-card>

        <!-- Expense Creation Options -->
        <b-card class="mb-3" v-if="isAdmin">
          <b-form-checkbox v-model="createExpense">
            {{ $t('Create_Expense_For_Payment') }}
          </b-form-checkbox>
          <div v-if="createExpense" class="mt-3">
            <b-row>
              <b-col md="6">
                <b-form-group :label="$t('warehouse')">
                  <b-form-input 
                    :value="selectedWarehouse" 
                    readonly
                    class="bg-light"
                    v-if="selectedWarehouse"
                  ></b-form-input>
                  <v-select
                    v-else
                    v-model="expenseData.warehouse_id"
                    :reduce="label => label.value"
                    :placeholder="$t('Choose_Warehouse')"
                    :options="warehouses.map(w => ({label: w.name, value: w.id}))"
                    :clearable="false"
                  />
                  <small class="form-text text-muted" v-if="selectedWarehouse">
                    {{ $t('Warehouse_from_sale') }}
                  </small>
                </b-form-group>
              </b-col>
              <b-col md="6">
                <b-form-group :label="$t('Payment_Method') + ' *'">
                  <v-select
                    v-model="expenseData.payment_method"
                    :reduce="label => label.value"
                    :placeholder="$t('Choose_Payment_Method')"
                    :options="paymentMethodOptions"
                    :clearable="false"
                  />
                </b-form-group>
              </b-col>
              <b-col md="12" v-if="expenseData.payment_method === 'bank transfer'">
                <b-form-group :label="$t('Bank_Account') + ' *'">
                  <v-select
                    v-model="expenseData.bank_account_id"
                    :reduce="label => label.value"
                    :placeholder="$t('Choose_Bank_Account')"
                    :options="bankAccounts.map(b => ({label: b.account_number + ' - ' + b.account_name + ' (Balance: ' + formatCurrency(b.balance) + ')', value: b.id}))"
                    :clearable="false"
                  />
                </b-form-group>
              </b-col>
            </b-row>
          </div>
        </b-card>
        <div v-for="(commission, index) in selectedCommissions" :key="commission.id" class="mb-3">
          <b-card class="border-left-primary">
            <div class="row">
              <div class="col-md-6 mb-2">
                <p class="mb-1">
                  <strong>{{ $t('Sale_Ref') }}:</strong> 
                  <span class="text-primary">{{ commission.sale_ref }}</span>
                </p>
              </div>
              <div class="col-md-6 mb-2">
                <p class="mb-1">
                  <strong>{{ $t('Product') }}:</strong> 
                  <span class="text-info">{{ commission.product_name }}</span>
                </p>
              </div>
              <div class="col-md-6 mb-2">
                <p class="mb-1">
                  <strong>{{ $t('Qty_Sold') }}:</strong> 
                  <span class="font-weight-bold">{{ commission.quantity_sold }}</span>
                </p>
              </div>
              <div class="col-md-6 mb-2">
                <p class="mb-1">
                  <strong>{{ $t('Units_Qualified') }}:</strong> 
                  <span class="font-weight-bold text-success">{{ commission.commission_units }}</span>
                </p>
              </div>
              <div class="col-md-6 mb-2">
                <p class="mb-1">
                  <strong>{{ $t('Commission_Amount') }}:</strong> 
                  <span class="font-weight-bold text-primary">{{ formatCurrency(commission.commission_amount) }}</span>
                </p>
              </div>
              <div class="col-md-6 mb-2">
                <p class="mb-1">
                  <strong>{{ $t('Already_Paid') }}:</strong> 
                  <span class="font-weight-bold text-success">{{ formatCurrency(commission.paid_amount) }}</span>
                </p>
              </div>
              <div class="col-md-12 mb-3">
                <p class="mb-1">
                  <strong>{{ $t('Remaining') }}:</strong> 
                  <span class="font-weight-bold text-warning">{{ formatCurrency(commission.commission_amount - commission.paid_amount) }}</span>
                </p>
              </div>
              <div class="col-md-12">
                <b-form-group :label="$t('Total_Paid_Amount')">
                  <b-form-input
                    type="number"
                    step="0.01"
                    :min="0"
                    :max="commission.commission_amount"
                    v-model.number="paymentAmounts[index]"
                    :placeholder="$t('Enter_total_paid_amount') + ' (max: ' + formatCurrency(commission.commission_amount) + ')'"
                  ></b-form-input>
                  <small class="form-text text-muted">
                    {{ $t('Enter_total_amount_paid_for_this_commission') }} {{ formatCurrency(commission.commission_amount) }}.
                  </small>
                </b-form-group>
              </div>
            </div>
          </b-card>
        </div>
      </b-modal>

      <!-- Edit Quantity Modal -->
      <b-modal
        id="edit-quantity-modal"
        :title="$t('Edit_Quantity')"
        @ok="updateQuantity"
        :ok-title="$t('Save')"
        :cancel-title="$t('Cancel')"
      >
        <div v-if="editingCommission">
          <b-form-group :label="$t('Product')">
            <b-form-input :value="editingCommission.product_name" readonly></b-form-input>
          </b-form-group>
          <b-form-group :label="$t('Current_Quantity_Sold')">
            <b-form-input :value="editingCommission.quantity_sold" readonly></b-form-input>
          </b-form-group>
          <b-form-group :label="$t('New_Quantity_Sold') + ' *'">
            <b-form-input
              type="number"
              step="0.01"
              min="0"
              v-model.number="newQuantity"
              :placeholder="$t('Enter_new_quantity')"
            ></b-form-input>
            <small class="form-text text-muted">
              {{ $t('Commission_will_be_recalculated_based_on_new_quantity') }}
            </small>
          </b-form-group>
        </div>
      </b-modal>
    </b-card>
  </div>
</template>

<script>
import EthiopianDatePicker from '../../../../components/common/EthiopianDatePicker.vue';
import Kenat, { toEC } from 'kenat';

export default {
  metaInfo: {
    title: "Commission Details"
  },
  components: {
    EthiopianDatePicker
  },
  data() {
    return {
      isLoading: true,
      isAdmin: false,
      isCommissionAllowed: false,
      isBankAllowed: false,
      userId: null,
      user: null,
      summary: {
        total_earned: 0,
        total_paid: 0,
        total_due: 0,
      },
      productBreakdown: [],
      detailedView: [],
      products: [],
      filters: {
        date_from: '',
        date_to: '',
        product_id: null,
        status: '',
      },
      selectedCommissions: [],
      showPaymentModal: false,
      paymentAmounts: [],
      createExpense: false,
      expenseData: {
        warehouse_id: null,
        payment_method: 'cash',
        bank_account_id: null,
      },
      warehouses: [],
      bankAccounts: [],
      showEditQuantityModal: false,
      editingCommission: null,
      newQuantity: null,
      singlePaymentCommission: null,
      singlePaymentAmount: null,
      singlePaymentData: {
        payment_method: 'cash',
        bank_account_id: null,
      },
      singlePaymentWarehouse: null,
      singlePaymentReceiptFile: null,
    };
  },
  computed: {
    paymentMethodOptions() {
      const options = [
        { label: this.$t('Cash'), value: 'cash' },
      ];
      if (this.isBankAllowed) {
        options.push({ label: this.$t('Bank_Transfer'), value: 'bank transfer' });
      }
      return options;
    },
    statusOptionsComputed() {
      return [
        { label: this.$t('All'), value: '' },
        { label: this.$t('Unpaid'), value: 'unpaid' },
        { label: this.$t('Partial'), value: 'partial' },
        { label: this.$t('Paid'), value: 'paid' },
      ];
    },
    productColumns() {
      return [
        {
          label: this.$t('Product'),
          field: 'product_name',
          tdClass: 'text-left',
          thClass: 'text-left',
        },
        {
          label: this.$t('Total_Qty_Sold'),
          field: 'total_qty_sold',
          type: 'number',
          tdClass: 'text-right',
          thClass: 'text-right',
        },
        {
          label: this.$t('Total_Commission'),
          field: 'total_commission',
          type: 'number',
          tdClass: 'text-right',
          thClass: 'text-right',
          formatFn: (value) => this.formatCurrency(value),
        },
      ];
    },
    detailColumns() {
      return [
        {
          label: this.$t('date'),
          field: 'date',
          tdClass: 'text-left',
          thClass: 'text-left',
        },
        {
          label: this.$t('Sale_Ref'),
          field: 'sale_ref',
          tdClass: 'text-left',
          thClass: 'text-left',
        },
        {
          label: this.$t('Product'),
          field: 'product_name',
          tdClass: 'text-left',
          thClass: 'text-left',
        },
        {
          label: this.$t('Qty_Sold'),
          field: 'quantity_sold',
          type: 'number',
          tdClass: 'text-right',
          thClass: 'text-right',
        },
        {
          label: this.$t('Units_Qualified'),
          field: 'commission_units',
          type: 'number',
          tdClass: 'text-right',
          thClass: 'text-right',
        },
        {
          label: this.$t('Calculation'),
          field: 'commission_calculation',
          tdClass: 'text-left',
          thClass: 'text-left',
        },
        {
          label: this.$t('Commission_Amount'),
          field: 'commission_amount',
          type: 'number',
          tdClass: 'text-right',
          thClass: 'text-right',
          formatFn: (value) => this.formatCurrency(value),
        },
        {
          label: this.$t('Paid_Amount'),
          field: 'paid_amount',
          type: 'number',
          tdClass: 'text-right',
          thClass: 'text-right',
          formatFn: (value) => this.formatCurrency(value),
        },
        {
          label: this.$t('Status'),
          field: 'status',
          tdClass: 'text-center',
          thClass: 'text-center',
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
    loadDetails() {
      this.isLoading = true;
      this.userId = this.$route.params.userId;
      
      let url = `commissions/user/${this.userId}?`;
      if (this.filters.date_from) {
        url += 'date_from=' + this.filters.date_from + '&';
      }
      if (this.filters.date_to) {
        url += 'date_to=' + this.filters.date_to + '&';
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
          this.user = response.data.user;
          this.summary = response.data.summary;
          this.productBreakdown = response.data.product_breakdown;
          this.detailedView = response.data.detailed_view;
          this.isAdmin = response.data.is_admin;
          this.isLoading = false;
        })
        .catch(error => {
          this.isLoading = false;
          this.makeToast('danger', this.$t('InvalidData'), this.$t('Failed'));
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
    checkAdmin() {
      axios
        .get('commissions/summary')
        .then(response => {
          this.isAdmin = response.data.is_admin;
        })
        .catch(error => {
          console.error('Error checking admin status:', error);
        });
    },
    resetFilters() {
      this.filters = {
        date_from: '',
        date_to: '',
        product_id: null,
        status: '',
      };
      this.loadDetails();
    },
    onSelectAll(params) {
      this.selectedCommissions = params.selectedRows;
      this.initializePaymentAmounts();
    },
    onSelectionChange(params) {
      this.selectedCommissions = params.selectedRows;
      this.initializePaymentAmounts();
    },
    initializePaymentAmounts() {
      this.paymentAmounts = this.selectedCommissions.map(c => c.paid_amount || 0);
    },
    processPayment() {
      if (this.selectedCommissions.length === 0) {
        this.makeToast('warning', this.$t('Please_select_at_least_one_commission'), this.$t('Warning'));
        return;
      }

      // Validate payment amounts
      for (let i = 0; i < this.selectedCommissions.length; i++) {
        const commission = this.selectedCommissions[i];
        const amount = this.paymentAmounts[i] || 0;
        if (amount > commission.commission_amount) {
          this.makeToast('danger', this.$t('Payment_amount_cannot_exceed_commission_amount') + ' ' + commission.sale_ref, this.$t('Error'));
          return;
        }
      }

      // Validate expense data if creating expense
      if (this.createExpense) {
        // Try to get warehouse from sale first
        if (!this.expenseData.warehouse_id) {
          const firstCommission = this.selectedCommissions[0];
          const fullCommission = this.detailedView.find(c => c.id === firstCommission.id);
          if (fullCommission && fullCommission.warehouse_id) {
            this.expenseData.warehouse_id = fullCommission.warehouse_id;
          }
        }
        
        if (!this.expenseData.warehouse_id) {
          this.makeToast('danger', this.$t('Please_select_warehouse'), this.$t('Error'));
          return;
        }
        if (!this.expenseData.payment_method) {
          this.makeToast('danger', this.$t('Please_select_payment_method'), this.$t('Error'));
          return;
        }
        if (this.expenseData.payment_method === 'bank transfer' && !this.expenseData.bank_account_id) {
          this.makeToast('danger', this.$t('Please_select_bank_account'), this.$t('Error'));
          return;
        }
      }

      const commissionIds = this.selectedCommissions.map(c => c.id);
      const payload = {
        commission_ids: commissionIds,
        paid_amounts: this.paymentAmounts,
        create_expense: this.createExpense,
      };

      if (this.createExpense) {
        // Use warehouse from sale if available, otherwise use selected warehouse
        if (!this.expenseData.warehouse_id) {
          const firstCommission = this.selectedCommissions[0];
          const fullCommission = this.detailedView.find(c => c.id === firstCommission.id);
          if (fullCommission && fullCommission.warehouse_id) {
            payload.warehouse_id = fullCommission.warehouse_id;
          } else {
            payload.warehouse_id = this.expenseData.warehouse_id;
          }
        } else {
          payload.warehouse_id = this.expenseData.warehouse_id;
        }
        payload.payment_method = this.expenseData.payment_method;
        if (this.expenseData.payment_method === 'bank transfer') {
          payload.bank_account_id = this.expenseData.bank_account_id;
        }
      }
      
      axios
        .post('commissions/update-payment', payload)
        .then(response => {
          this.makeToast('success', this.$t('Payments_updated_successfully'), this.$t('Success'));
          this.showPaymentModal = false;
          this.resetPaymentForm();
          this.loadDetails();
        })
        .catch(error => {
          this.makeToast('danger', error.response?.data?.message || this.$t('Failed_to_update_payments'), this.$t('Error'));
        });
    },
    editQuantity(commission) {
      this.editingCommission = commission;
      this.newQuantity = commission.quantity_sold;
      this.$bvModal.show('edit-quantity-modal');
    },
    updateQuantity() {
      if (!this.newQuantity || this.newQuantity <= 0) {
        this.makeToast('danger', this.$t('Please_enter_valid_quantity'), this.$t('Error'));
        return;
      }

      axios
        .put(`commissions/${this.editingCommission.id}/update-quantity`, {
          quantity_sold: this.newQuantity
        })
        .then(response => {
          this.makeToast('success', this.$t('Commission_updated_successfully'), this.$t('Success'));
          this.$bvModal.hide('edit-quantity-modal');
          this.editingCommission = null;
          this.newQuantity = null;
          this.loadDetails();
        })
        .catch(error => {
          this.makeToast('danger', error.response?.data?.error || this.$t('Failed_to_update_commission'), this.$t('Error'));
        });
    },
    createPayment(commission) {
      // Find full commission details from detailedView
      const fullCommission = this.detailedView.find(c => c.id === commission.id);
      if (!fullCommission) {
        this.makeToast('danger', this.$t('Commission_not_found'), this.$t('Error'));
        return;
      }

      this.singlePaymentCommission = fullCommission;
      this.singlePaymentAmount = fullCommission.commission_amount - fullCommission.paid_amount;
      this.singlePaymentWarehouse = fullCommission.warehouse_name || null;
      this.singlePaymentData = {
        payment_method: 'cash',
        bank_account_id: null,
      };
      // Reset to cash if bank transfer is not allowed
      if (!this.isBankAllowed && this.singlePaymentData.payment_method === 'bank transfer') {
        this.singlePaymentData.payment_method = 'cash';
      }
      this.$bvModal.show('create-payment-modal');
    },
    processSinglePayment() {
      if (!this.singlePaymentCommission) {
        this.makeToast('danger', this.$t('Commission_not_found'), this.$t('Error'));
        return;
      }

      if (!this.singlePaymentAmount || this.singlePaymentAmount <= 0) {
        this.makeToast('danger', this.$t('Please_enter_valid_payment_amount'), this.$t('Error'));
        return;
      }

      const maxAmount = this.singlePaymentCommission.commission_amount - this.singlePaymentCommission.paid_amount;
      if (this.singlePaymentAmount > maxAmount) {
        this.makeToast('danger', this.$t('Payment_amount_cannot_exceed_unpaid_amount'), this.$t('Error'));
        return;
      }

      if (!this.singlePaymentData.payment_method) {
        this.makeToast('danger', this.$t('Please_select_payment_method'), this.$t('Error'));
        return;
      }

      if (this.singlePaymentData.payment_method === 'bank transfer' && !this.singlePaymentData.bank_account_id) {
        this.makeToast('danger', this.$t('Please_select_bank_account'), this.$t('Error'));
        return;
      }

      // Calculate new paid amount (current + payment)
      const newPaidAmount = this.singlePaymentCommission.paid_amount + this.singlePaymentAmount;

      // Create FormData for file upload
      const formData = new FormData();
      formData.append('commission_ids[]', this.singlePaymentCommission.id);
      formData.append('paid_amounts[]', newPaidAmount);
      formData.append('create_expense', true);
      formData.append('payment_method', this.singlePaymentData.payment_method);

      if (this.singlePaymentCommission.warehouse_id) {
        formData.append('warehouse_id', this.singlePaymentCommission.warehouse_id);
      }

      if (this.singlePaymentData.payment_method === 'bank transfer') {
        formData.append('bank_account_id', this.singlePaymentData.bank_account_id);
        
        // Add receipt file if provided
        if (this.singlePaymentReceiptFile) {
          formData.append('receipt_file', this.singlePaymentReceiptFile);
        }
      }

      axios
        .post('commissions/update-payment', formData, {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        })
        .then(response => {
          this.makeToast('success', this.$t('Payment_created_successfully'), this.$t('Success'));
          this.$bvModal.hide('create-payment-modal');
          this.singlePaymentCommission = null;
          this.singlePaymentAmount = null;
          this.singlePaymentWarehouse = null;
          this.singlePaymentReceiptFile = null;
          this.loadDetails();
        })
        .catch(error => {
          this.makeToast('danger', error.response?.data?.message || error.response?.data?.error || this.$t('Failed_to_create_payment'), this.$t('Error'));
        });
    },
    confirmDelete(commission) {
      this.$bvModal.msgBoxConfirm(
        this.$t('Are_you_sure_you_want_to_delete_this_commission'),
        {
          title: this.$t('Delete_Commission'),
          size: 'sm',
          buttonSize: 'sm',
          okVariant: 'danger',
          okTitle: this.$t('Delete'),
          cancelTitle: this.$t('Cancel'),
          footerClass: 'p-2',
          hideHeaderClose: false,
          centered: true
        }
      ).then(value => {
        if (value) {
          this.deleteCommission(commission.id);
        }
      });
    },
    deleteCommission(commissionId) {
      axios
        .delete(`commissions/${commissionId}`)
        .then(response => {
          this.makeToast('success', this.$t('Commission_deleted_successfully'), this.$t('Success'));
          this.loadDetails();
        })
        .catch(error => {
          this.makeToast('danger', error.response?.data?.error || this.$t('Failed_to_delete_commission'), this.$t('Error'));
        });
    },
    loadWarehouses() {
      axios
        .get('expenses/create')
        .then(response => {
          this.warehouses = response.data.warehouses || [];
          if (this.isBankAllowed) {
            this.bankAccounts = response.data.bank_accounts || [];
          }
        })
        .catch(error => {
          console.error('Error loading warehouses and bank accounts:', error);
          // Fallback to individual endpoints
          axios.get('warehouses?limit=-1').then(r => {
            this.warehouses = r.data.warehouses || [];
          });
          if (this.isBankAllowed) {
            axios.get('bank_accounts?limit=-1').then(r => {
              this.bankAccounts = r.data.bank_accounts || [];
            });
          }
        });
    },
    resetPaymentForm() {
      this.selectedCommissions = [];
      this.paymentAmounts = [];
      this.createExpense = false;
      this.expenseData = {
        warehouse_id: null,
        payment_method: 'cash',
        bank_account_id: null,
      };
      // Reset to cash if bank transfer is not allowed
      if (!this.isBankAllowed && this.expenseData.payment_method === 'bank transfer') {
        this.expenseData.payment_method = 'cash';
      }
    },
    formatCurrency(value) {
      return parseFloat(value).toFixed(2);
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
            this.isCommissionAllowed = settings.is_commission_allowed == 1 || settings.is_commission_allowed === true || settings.is_commission_allowed === '1';
            this.isBankAllowed = settings.is_bank_allowed == 1 || settings.is_bank_allowed === true || settings.is_bank_allowed === '1';
            
            // Reset payment method to cash if bank transfer is not allowed
            if (!this.isBankAllowed) {
              if (this.singlePaymentData.payment_method === 'bank transfer') {
                this.singlePaymentData.payment_method = 'cash';
                this.singlePaymentData.bank_account_id = null;
              }
              if (this.expenseData.payment_method === 'bank transfer') {
                this.expenseData.payment_method = 'cash';
                this.expenseData.bank_account_id = null;
              }
            }
            
            // Only load commission data if commission is allowed
            if (this.isCommissionAllowed) {
              // Load filters from query params
              if (this.$route.query.date_from) {
                this.filters.date_from = this.$route.query.date_from;
              }
              if (this.$route.query.date_to) {
                this.filters.date_to = this.$route.query.date_to;
              }
              if (this.$route.query.product_id) {
                this.filters.product_id = parseInt(this.$route.query.product_id);
              }
              if (this.$route.query.status) {
                this.filters.status = this.$route.query.status;
              }

              this.checkAdmin();
              this.loadDetails();
              this.loadProducts();
              this.loadWarehouses();
            } else {
              this.isLoading = false;
            }
          } else {
            this.isCommissionAllowed = false;
            this.isBankAllowed = false;
            this.isLoading = false;
          }
        })
        .catch(error => {
          this.isCommissionAllowed = false;
          this.isBankAllowed = false;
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
  font-size: 0.85rem;
}

.main-content h1, .main-content h2, .main-content h3, .main-content h4, .main-content h5, .main-content h6 {
  font-size: 0.9rem;
  font-weight: 600;
}

.main-content .card-title,
.main-content .card-header h5 {
  font-size: 0.85rem;
  font-weight: 600;
}

.main-content .card-header h5 {
  font-size: 0.8rem;
}

.main-content p, .main-content span, .main-content div, .main-content label {
  font-size: 0.8rem;
}

.main-content .table {
  font-size: 0.75rem;
}

.main-content .form-group label {
  font-size: 0.8rem;
  font-weight: 500;
}

.main-content .badge {
  font-size: 0.75rem;
}

.main-content .btn {
  font-size: 0.8rem;
}

h4, h5, h6 {
  font-weight: 600;
  font-size: 0.9rem;
}

h5 {
  font-size: 0.85rem;
}

h6 {
  font-size: 0.8rem;
}

/* User info card */
.user-avatar {
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f8f9fa;
  border-radius: 50%;
}

/* Summary cards responsive */
@media (max-width: 576px) {
  .h-100 {
    min-height: auto !important;
  }
}

/* Table responsive */
.table-responsive {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

/* Payment modal card */
.border-left-primary {
  border-left: 4px solid #007bff !important;
}

/* Sidebar styling */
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

/* Responsive adjustments */
@media (max-width: 768px) {
  .vgt-table {
    font-size: 0.875rem;
  }
  
  .vgt-table th,
  .vgt-table td {
    padding: 0.5rem;
  }
}
</style>
