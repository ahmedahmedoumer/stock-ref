<template>
  <div class="main-content">
    <breadcumb :page="$t('TelegramNotifications')" :folder="$t('Settings')"/>
    <div v-if="isLoading" class="loading_page spinner spinner-primary mr-3"></div>

    <!-- Telegram Notification Settings -->
    <validation-observer ref="form_telegram" v-if="!isLoading">
      <b-form>
        <!-- Hidden bot token field to keep it in state -->
        <input type="hidden" v-model="telegram_settings.bot_token" />
        
        <b-row class="mt-4">
          <b-col lg="12" md="12" sm="12">
            <b-card no-body>
              <b-card-body>
                <!-- Enable Notifications Toggle (Left) -->
                <b-row class="mb-4">
                  <b-col md="12">
                    <label class="switch switch-primary mb-0">
                      <input type="checkbox" v-model="telegram_settings.is_enabled" :checked="telegram_settings.is_enabled">
                      <span class="slider"></span>
                    </label>
                    <span class="ml-2">{{$t('EnableTelegramNotifications')}}</span>
                  </b-col>
                </b-row>

                <!-- Steps to Setup -->
                <b-row class="mb-4">
                  <b-col md="12">
                    <h6 class="mb-3">{{$t('SetupSteps')}}</h6>
                    <ol class="pl-3">
                      <li class="mb-2">
                        <strong>{{$t('Step1')}}:</strong> {{$t('Step1Description')}}
                        <a :href="telegramJoinLink" target="_blank" rel="noopener" class="ml-1">@zemenstockbot</a>
                      </li>
                      <li class="mb-2">
                        <strong>{{$t('Step2')}}:</strong> {{$t('Step2Description')}}
                        <a href="https://t.me/userinfobot" target="_blank" rel="noopener" class="ml-1">@userinfobot</a>
                      </li>
                      <li class="mb-2">
                        <strong>{{$t('Step3')}}:</strong> {{$t('Step3Description')}}
                      </li>
                      <li class="mb-2">
                        <strong>{{$t('Step4')}}:</strong> {{$t('Step4Description')}}
                      </li>
                      <li class="mb-2">
                        <strong>{{$t('Step5')}}:</strong> {{$t('Step5Description')}}
                      </li>
                    </ol>
                    <p class="text-muted mt-2">
                      <i class="i-Info-Circle mr-1"></i>
                      {{$t('ChatIDTutorialHint')}} 
                      <a href="https://www.youtube.com/shorts/b81_8ekbKpg?feature=share" target="_blank" rel="noopener" class="ml-1">{{$t('ViewTutorial')}}</a>
                    </p>
                  </b-col>
                </b-row>

                <!-- Chat ID + Test -->
                <b-row>
                  <b-col lg="6" md="6" sm="12" class="mb-3">
                    <validation-provider
                      name="chat_id"
                      :rules="{ }"
                      v-slot="validationContext"
                    >
                      <b-form-group :label="$t('ChatID')">
                        <b-input-group>
                          <b-form-input
                            :state="getValidationState(validationContext)"
                            aria-describedby="chat_id-feedback"
                            :placeholder="$t('ChatID')"
                            v-model="telegram_settings.chat_id"
                          ></b-form-input>
                          <b-input-group-append>
                            <b-button 
                              variant="info" 
                              @click="testNotification"
                              :disabled="!telegram_settings.bot_token || !telegram_settings.chat_id"
                            >
                              {{$t('TestNotification')}}
                            </b-button>
                          </b-input-group-append>
                        </b-input-group>
                        <b-form-invalid-feedback id="chat_id-feedback">
                          {{ validationContext.errors[0] }}
                        </b-form-invalid-feedback>
                      </b-form-group>
                    </validation-provider>
                  </b-col>
                </b-row>

              </b-card-body>
            </b-card>
          </b-col>
        </b-row>
      </b-form>
    </validation-observer>

    <!-- Notification Types Categories -->
    <b-row class="mt-4" v-if="!isLoading">
      <b-col lg="12" md="12" sm="12">
        <b-card no-body :header="$t('NotificationTypesByCategory')">
          <b-card-body>
            <b-row>
              <b-col md="6">
                <h6>💰 {{$t('SalesAndPayments')}}</h6>
                <ul>
                  <li>{{$t('SalesCreated')}}</li>
                  <li>{{$t('SaleReturns')}}</li>
                  <li>{{$t('SalePayments')}}</li>
                </ul>
              </b-col>
              <b-col md="6">
                <h6>📦 {{$t('PurchasesAndPayments')}}</h6>
                <ul>
                  <li>{{$t('PurchasesCreated')}}</li>
                  <li>{{$t('PurchaseReturns')}}</li>
                  <li>{{$t('PurchasePayments')}}</li>
                </ul>
              </b-col>
              <b-col md="6" class="mt-3">
                <h6>⚠️ {{$t('StockAlertsCategory')}}</h6>
                <ul>
                  <li>{{$t('LowStockWarnings')}}</li>
                  <li>{{$t('StockAlertThresholdReached')}}</li>
                </ul>
              </b-col>
              <b-col md="6" class="mt-3">
                <h6>👥 {{$t('SystemAndUsers')}}</h6>
                <ul>
                  <li>{{$t('NewCustomers')}}</li>
                  <li>{{$t('NewSuppliers')}}</li>
                  <li>{{$t('NewUsers')}}</li>
                </ul>
              </b-col>
              <b-col md="6" class="mt-3">
                <h6>📊 {{$t('Reports')}}</h6>
                <ul>
                  <li>{{$t('WeeklyBusinessReport')}}</li>
                </ul>
              </b-col>
              <b-col md="6" class="mt-3">
                <h6>🔁 {{$t('Transfers')}}</h6>
                <ul>
                  <li>{{$t('Transfers')}}</li>
                </ul>
              </b-col>
              <b-col md="6" class="mt-3">
                <h6>🏦 {{$t('Banking')}}</h6>
                <ul>
                  <li>{{$t('BankTransactions')}}</li>
                </ul>
              </b-col>
            </b-row>
          </b-card-body>
        </b-card>
      </b-col>
    </b-row>

    <!-- User Notifications Management -->
    <b-row class="mt-4" v-if="!isLoading">
      <b-col lg="12" md="12" sm="12">
        <b-card no-body :header="$t('UserTelegramNotifications')">
          <b-card-body>
            <!-- Add New User Notification Button -->
            <b-button variant="success" class="mb-3" @click="showAddUserModal">
              <i class="i-Add"></i> {{$t('AddUserNotification')}}
            </b-button>

            <!-- Users Table -->
            <div class="table-responsive">
              <table class="table table-hover">
                <thead>
                  <tr>
                    <th>{{$t('User')}}</th>
                    <th>{{$t('Name')}}</th>
                    <th>{{$t('ChatID')}}</th>
                    <th>{{$t('NotificationTypes')}}</th>
                    <th>{{$t('Status')}}</th>
                    <th>{{$t('Actions')}}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="userNotif in user_notifications" :key="userNotif.id">
                    <td>{{ userNotif.user ? userNotif.user.username : 'N/A' }}</td>
                    <td>{{ userNotif.name }}</td>
                    <td>{{ userNotif.chat_id }}</td>
                    <td>
                      <span v-for="(type, index) in userNotif.notification_types" :key="index" class="badge badge-primary mr-1">
                        {{ getNotificationTypeLabel(type) }}
                      </span>
                      <span v-if="!userNotif.notification_types || userNotif.notification_types.length === 0" class="text-muted">{{$t('None')}}</span>
                    </td>
                    <td>
                      <span :class="userNotif.is_enabled ? 'badge badge-success' : 'badge badge-danger'">
                        {{ userNotif.is_enabled ? $t('Enabled') : $t('Disabled') }}
                      </span>
                    </td>
                    <td>
                      <a 
                        @click="viewUserNotification(userNotif)" 
                        class="cursor-pointer mr-2" 
                        v-b-tooltip.hover 
                        :title="$t('View')"
                      >
                        <i class="i-Eye text-25 text-info"></i>
                      </a>
                      <a 
                        @click="editUserNotification(userNotif)" 
                        class="cursor-pointer mr-2" 
                        v-b-tooltip.hover 
                        :title="$t('Edit')"
                      >
                        <i class="i-Edit text-25 text-success"></i>
                      </a>
                      <a 
                        @click="deleteUserNotification(userNotif.id)" 
                        class="cursor-pointer" 
                        v-b-tooltip.hover 
                        :title="$t('DeleteButton')"
                      >
                        <i class="i-Close-Window text-25 text-danger"></i>
                      </a>
                    </td>
                  </tr>
                  <tr v-if="!user_notifications || user_notifications.length === 0">
                    <td colspan="6" class="text-center text-muted">{{$t('NoUserNotificationsConfigured')}}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </b-card-body>
        </b-card>
      </b-col>
    </b-row>

    <!-- Add/Edit/View User Notification Modal -->
    <b-modal
      id="userNotificationModal"
      :title="viewMode ? $t('View') + ' ' + $t('UserTelegramNotifications') : (editingUserNotif ? $t('EditUserNotification') : $t('AddEditUserNotification'))"
      hide-footer
      size="lg"
    >
      <validation-observer ref="form_user_notif">
        <b-form @submit.prevent="Submit_User_Notification">
          <b-row>
            <b-col md="12">
              <validation-provider
                name="user_id"
                rules="required"
                v-slot="validationContext"
              >
                <b-form-group :label="$t('User') + ' *'">
                  <b-form-select
                    v-model="user_notification_form.user_id"
                    :state="getValidationState(validationContext)"
                    :disabled="editingUserNotif || viewMode"
                  >
                    <option value="">{{$t('SelectUser')}}</option>
                    <option v-for="user in users" :key="user.id" :value="user.id">
                      {{ user.username }} ({{ user.email }})
                    </option>
                  </b-form-select>
                  <b-form-invalid-feedback>{{ validationContext.errors[0] }}</b-form-invalid-feedback>
                </b-form-group>
              </validation-provider>
            </b-col>

            <b-col md="12">
              <validation-provider
                name="name"
                rules="required"
                v-slot="validationContext"
              >
                <b-form-group :label="$t('DisplayName') + ' *'">
                  <b-form-input
                    v-model="user_notification_form.name"
                    :state="getValidationState(validationContext)"
                    :placeholder="$t('DisplayName')"
                    :disabled="viewMode"
                  ></b-form-input>
                  <b-form-invalid-feedback>{{ validationContext.errors[0] }}</b-form-invalid-feedback>
                </b-form-group>
              </validation-provider>
            </b-col>

            <b-col md="12">
              <validation-provider
                name="chat_id"
                rules="required"
                v-slot="validationContext"
              >
                <b-form-group :label="$t('TelegramChatID') + ' *'">
                  <b-form-input
                    v-model="user_notification_form.chat_id"
                    :state="getValidationState(validationContext)"
                    :placeholder="$t('EnterTelegramChatID')"
                    :disabled="viewMode"
                  ></b-form-input>
                  <b-form-invalid-feedback>{{ validationContext.errors[0] }}</b-form-invalid-feedback>
                  <p class="text-muted small">{{$t('GetYourChatID')}}</p>
                </b-form-group>
              </validation-provider>
            </b-col>

            <b-col md="12" class="mt-3">
              <b-form-group :label="$t('EnableNotifications')">
                <label class="switch switch-primary mr-3">
                  <input type="checkbox" v-model="user_notification_form.is_enabled" :disabled="viewMode">
                  <span class="slider"></span>
                </label>
              </b-form-group>
            </b-col>

            <b-col md="12" class="mt-3">
              <b-form-group :label="$t('NotificationTypes')">
                <b-form-checkbox-group v-model="user_notification_form.notification_types" :disabled="viewMode">
                  <b-row>
                    <b-col md="6">
                      <h6>💰 {{$t('SalesAndPayments')}}</h6>
                      <b-form-checkbox value="sales">{{$t('SalesNotifications')}}</b-form-checkbox>
                    </b-col>
                    <b-col md="6">
                      <h6>📦 {{$t('PurchasesAndPayments')}}</h6>
                      <b-form-checkbox value="purchases">{{$t('PurchaseNotifications')}}</b-form-checkbox>
                    </b-col>
                    <b-col md="6" class="mt-2">
                      <h6>⚠️ {{$t('StockAlertsCategory')}}</h6>
                      <b-form-checkbox value="stock_alerts">{{$t('StockAlerts')}}</b-form-checkbox>
                    </b-col>
                    <b-col md="6" class="mt-2">
                      <h6>👥 {{$t('SystemAndUsers')}}</h6>
                      <b-form-checkbox value="system">{{$t('SystemNotifications')}}</b-form-checkbox>
                    </b-col>
                    <b-col md="6" class="mt-2">
                      <h6>🔁 {{$t('Transfers')}}</h6>
                      <b-form-checkbox value="transfers">{{$t('TransferNotifications') || $t('Transfers')}}</b-form-checkbox>
                    </b-col>
                    <b-col md="6" class="mt-2">
                      <h6>📊 {{$t('Reports')}}</h6>
                      <b-form-checkbox value="weekly_report">{{$t('WeeklyReport')}}</b-form-checkbox>
                    </b-col>
                    <b-col md="6" class="mt-2">
                      <h6>🏦 {{$t('Banking')}}</h6>
                      <b-form-checkbox value="bank_transactions">{{$t('BankTransactions')}}</b-form-checkbox>
                    </b-col>
                  </b-row>
                </b-form-checkbox-group>
              </b-form-group>
            </b-col>

            <b-col md="12" class="mt-3">
              <b-button v-if="!viewMode" variant="primary" type="submit" :disabled="SubmitProcessing">
                {{ editingUserNotif ? $t('Update') : $t('Create') }}
              </b-button>
              <b-button variant="secondary" @click="closeUserModal" class="ml-2">{{$t('Cancel')}}</b-button>
            </b-col>
          </b-row>
        </b-form>
      </validation-observer>
    </b-modal>

  </div>
</template>

<script>
import { mapActions, mapGetters } from "vuex";
import NProgress from "nprogress";

export default {
  metaInfo: {
    title: "Telegram Notifications"
  },
  data() {
    return {
      isLoading: true,
      showBotToken: false,
      telegram_snapshot: null,
      SubmitProcessing: false,
      telegram_settings: {
        id: null,
        bot_token: "",
        chat_id: "",
        is_enabled: false,
        notification_types: []
      },
      telegramJoinLink: "https://t.me/zemenstockbot",
      user_notifications: [],
      users: [],
      editingUserNotif: null,
      user_notification_form: {
        user_id: "",
        name: "",
        chat_id: "",
        is_enabled: true,
        notification_types: []
      },
      viewMode: false
    };
  },

  methods: {
    ...mapActions(["refreshUserPermissions"]),

    //------------- Submit Validation Telegram Settings
    Submit_Telegram_Settings() {
      this.$refs.form_telegram.validate().then(success => {
        if (!success) {
          this.makeToast(
            "danger",
            this.$t("Please_fill_the_form_correctly"),
            this.$t("Failed")
          );
        } else {
          this.Update_Telegram_Settings();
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
    },

    getValidationState({ dirty, validated, valid = null }) {
      return dirty || validated ? valid : null;
    },

    getNotificationTypeLabel(type) {
      const labels = {
        'sales': this.$t('Sales'),
        'purchases': this.$t('Purchases'),
        'stock_alerts': this.$t('StockAlerts'),
        'system': this.$t('SystemNotifications'),
        'transfers': this.$t('Transfers'),
        'weekly_report': this.$t('WeeklyReport'),
        'bank_transactions': this.$t('BankTransactions')
      };
      return labels[type] || type;
    },

    //---------------------------------- Update Telegram Settings ----------------\\
    Update_Telegram_Settings() {
      NProgress.start();
      NProgress.set(0.1);

      const payload = {
        bot_token: this.telegram_settings.bot_token,
        is_enabled: this.telegram_settings.is_enabled === true || this.telegram_settings.is_enabled === 'true',
        notification_types: this.telegram_settings.notification_types
      };
      // chat_id is optional for submit; only send when filled so we don't wipe existing value
      if (this.telegram_settings.chat_id) {
        payload.chat_id = this.telegram_settings.chat_id;
      }

      if (this.telegram_settings.id) {
        axios.put(`telegram_settings/${this.telegram_settings.id}`, payload)
          .then(response => {
            Fire.$emit("Event_Telegram_Settings");
            this.makeToast(
              "success",
              this.$t("Successfully_Updated"),
              this.$t("Success")
            );
            NProgress.done();
          })
          .catch(error => {
            NProgress.done();
            this.makeToast("danger", this.$t("InvalidData"), this.$t("Failed"));
          });
      } else {
        axios.post('telegram_settings', payload)
          .then(response => {
            Fire.$emit("Event_Telegram_Settings");
            this.makeToast(
              "success",
              this.$t("Successfully_Updated"),
              this.$t("Success")
            );
            NProgress.done();
          })
          .catch(error => {
            NProgress.done();
            this.makeToast("danger", this.$t("InvalidData"), this.$t("Failed"));
          });
      }
    },

    //---------------------------------- Test Notification ----------------\\
    testNotification() {
      NProgress.start();
      NProgress.set(0.1);
      axios
        .post("telegram_settings/test", {
          bot_token: this.telegram_settings.bot_token,
          chat_id: this.telegram_settings.chat_id
        })
        .then(response => {
          this.makeToast(
            "success",
            this.$t("TestNotificationSent"),
            this.$t("Success")
          );
          NProgress.done();
        })
        .catch(error => {
          NProgress.done();
          this.makeToast("danger", this.$t("TestNotificationFailed"), this.$t("Failed"));
        });
    },

    //---------------------------------- Get Telegram Settings ----------------\\ 
    get_Telegram_Settings() {
      axios
        .get("get_telegram_settings")
        .then(response => {
          if (response.data.telegram_settings) {
            this.telegram_settings = response.data.telegram_settings;
            // Ensure notification_types is an array
            if (!Array.isArray(this.telegram_settings.notification_types)) {
              this.telegram_settings.notification_types = [];
            }
            // Convert is_enabled to boolean if needed
            if (typeof this.telegram_settings.is_enabled === 'number') {
              this.telegram_settings.is_enabled = this.telegram_settings.is_enabled === 1;
            }
          } else {
            // Initialize with default values if no settings exist
            this.telegram_settings = {
              id: null,
              bot_token: "",
              chat_id: "",
              is_enabled: false,
              notification_types: []
            };
          }
          // snapshot for "Saved/Unsaved changes" UX
          this.telegram_snapshot = JSON.parse(JSON.stringify(this.telegram_settings));
          this.isLoading = false;
        })
        .catch(error => {
          this.isLoading = false;
        });
    },

    //---------------------------------- Get User Notifications ----------------\\
    get_User_Notifications() {
      axios
        .get("telegram_user_notifications")
        .then(response => {
          this.user_notifications = response.data.user_notifications || [];
        })
        .catch(error => {
          console.error('Error fetching user notifications:', error);
        });
    },

    //---------------------------------- Get Users ----------------\\
    get_Users() {
      axios
        .get("users_for_telegram")
        .then(response => {
          this.users = response.data.users || [];
        })
        .catch(error => {
          console.error('Error fetching users:', error);
        });
    },

    //---------------------------------- Show Add User Modal ----------------\\
    showAddUserModal() {
      this.editingUserNotif = null;
      this.viewMode = false;
      this.user_notification_form = {
        user_id: "",
        name: "",
        chat_id: "",
        is_enabled: true,
        notification_types: []
      };
      this.$bvModal.show('userNotificationModal');
    },

    //---------------------------------- View User Notification ----------------\\
    viewUserNotification(userNotif) {
      this.editingUserNotif = userNotif;
      this.user_notification_form = {
        user_id: userNotif.user_id,
        name: userNotif.name,
        chat_id: userNotif.chat_id,
        is_enabled: userNotif.is_enabled === 1 || userNotif.is_enabled === true,
        notification_types: Array.isArray(userNotif.notification_types) ? userNotif.notification_types : []
      };
      // Show modal in view-only mode
      this.viewMode = true;
      this.$bvModal.show('userNotificationModal');
    },

    //---------------------------------- Edit User Notification ----------------\\
    editUserNotification(userNotif) {
      this.editingUserNotif = userNotif;
      this.user_notification_form = {
        user_id: userNotif.user_id,
        name: userNotif.name,
        chat_id: userNotif.chat_id,
        is_enabled: userNotif.is_enabled === 1 || userNotif.is_enabled === true,
        notification_types: Array.isArray(userNotif.notification_types) ? userNotif.notification_types : []
      };
      // Enable edit mode
      this.viewMode = false;
      this.$bvModal.show('userNotificationModal');
    },

    //---------------------------------- Close User Modal ----------------\\
    closeUserModal() {
      this.$bvModal.hide('userNotificationModal');
      this.editingUserNotif = null;
      this.viewMode = false;
      this.user_notification_form = {
        user_id: "",
        name: "",
        chat_id: "",
        is_enabled: true,
        notification_types: []
      };
    },

    //---------------------------------- Submit User Notification ----------------\\
    Submit_User_Notification() {
      this.$refs.form_user_notif.validate().then(success => {
        if (!success) {
          this.makeToast(
            "danger",
            this.$t("Please_fill_the_form_correctly"),
            this.$t("Failed")
          );
        } else {
          this.SubmitProcessing = true;
          NProgress.start();
          NProgress.set(0.1);

          if (this.editingUserNotif) {
            // Update
            axios.put(`telegram_user_notifications/${this.editingUserNotif.id}`, this.user_notification_form)
              .then(response => {
                this.makeToast("success", "User notification updated successfully", "Success");
                this.get_User_Notifications();
                this.closeUserModal();
                NProgress.done();
                this.SubmitProcessing = false;
              })
              .catch(error => {
                this.makeToast("danger", "Failed to update user notification", "Failed");
                NProgress.done();
                this.SubmitProcessing = false;
              });
          } else {
            // Create
            axios.post('telegram_user_notifications', this.user_notification_form)
              .then(response => {
                this.makeToast("success", "User notification created successfully", "Success");
                this.get_User_Notifications();
                this.closeUserModal();
                NProgress.done();
                this.SubmitProcessing = false;
              })
              .catch(error => {
                this.makeToast("danger", "Failed to create user notification", "Failed");
                NProgress.done();
                this.SubmitProcessing = false;
              });
          }
        }
      });
    },

    //---------------------------------- Delete User Notification ----------------\\
    deleteUserNotification(id) {
      const title = this.fallbackT("Delete.Title", "Are you sure?");
      const text = this.fallbackT("Delete.Text", "You won't be able to revert this!");
      const confirmBtn = this.fallbackT("Delete.confirmButtonText", "Yes, delete it!");
      const cancelBtn = this.fallbackT("Delete.cancelButtonText", "Cancel");

      this.$swal({
        title,
        text,
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        cancelButtonText: cancelBtn,
        confirmButtonText: confirmBtn
      }).then(result => {
        if (result.value) {
          NProgress.start();
          NProgress.set(0.1);
          axios
            .delete(`telegram_user_notifications/${id}`)
            .then(response => {
              this.makeToast(
                "success",
                this.fallbackT("Delete.Deleted", "Deleted!"),
                this.fallbackT("Success", "Success")
              );
              this.get_User_Notifications();
              NProgress.done();
            })
            .catch(error => {
              this.makeToast(
                "danger",
                this.fallbackT("Delete.Failed", "Failed"),
                this.fallbackT("Failed", "Failed")
              );
              NProgress.done();
            });
        }
      });
    },

    // Fallback translator to avoid showing raw keys if missing
    fallbackT(key, fallbackText) {
      const translated = this.$t(key);
      return translated === key ? fallbackText : translated;
    }

   
  }, //end Methods

  computed: {
    isTelegramDirty() {
      if (!this.telegram_snapshot) return false;
      const current = {
        bot_token: this.telegram_settings.bot_token || "",
        chat_id: this.telegram_settings.chat_id || "",
        is_enabled: !!this.telegram_settings.is_enabled
      };
      const snap = {
        bot_token: this.telegram_snapshot.bot_token || "",
        chat_id: this.telegram_snapshot.chat_id || "",
        is_enabled: !!this.telegram_snapshot.is_enabled
      };
      return JSON.stringify(current) !== JSON.stringify(snap);
    }
  },

  //----------------------------- Created function-------------------

  created: function() {
    this.get_Telegram_Settings();
    this.get_User_Notifications();
    this.get_Users();

    Fire.$on("Event_Telegram_Settings", () => {
      this.get_Telegram_Settings();
      this.get_User_Notifications();
    });

  }
};
</script>
