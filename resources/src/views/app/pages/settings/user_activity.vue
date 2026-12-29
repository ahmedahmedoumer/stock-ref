<template>
  <div class="main-content user-activity-page">
    <breadcumb :page="$t('UserActivity')" :folder="$t('Settings')"/>
    <div v-if="isLoading" class="loading_page spinner spinner-primary mr-3"></div>

    <div v-else>
      <!-- Statistics Cards -->
      <b-row class="mb-3">
        <b-col lg="3" md="6" sm="12" class="mb-2">
          <b-card class="text-center" style="font-size: 0.875rem;">
            <h4 class="text-primary mb-1" style="font-size: 1.5rem; font-weight: 600;">{{ stats.active_sessions || 0 }}</h4>
            <p class="mb-0" style="font-size: 0.75rem; color: #6c757d;">{{$t('ActiveSessions')}}</p>
          </b-card>
        </b-col>
        <b-col lg="3" md="6" sm="12" class="mb-2">
          <b-card class="text-center" style="font-size: 0.875rem;">
            <h4 class="text-success mb-1" style="font-size: 1.5rem; font-weight: 600;">{{ stats.total_devices || 0 }}</h4>
            <p class="mb-0" style="font-size: 0.75rem; color: #6c757d;">{{$t('TotalDevices')}}</p>
          </b-card>
        </b-col>
        <b-col lg="3" md="6" sm="12" class="mb-2">
          <b-card class="text-center" style="font-size: 0.875rem;">
            <h4 class="text-info mb-1" style="font-size: 1.5rem; font-weight: 600;">{{ stats.total_logins || 0 }}</h4>
            <p class="mb-0" style="font-size: 0.75rem; color: #6c757d;">{{$t('TotalLogins')}}</p>
          </b-card>
        </b-col>
        <b-col lg="3" md="6" sm="12" class="mb-2">
          <b-card class="text-center" style="font-size: 0.875rem;">
            <h4 class="text-warning mb-1" style="font-size: 1.5rem; font-weight: 600;">{{ activities.length }}</h4>
            <p class="mb-0" style="font-size: 0.75rem; color: #6c757d;">{{$t('RecentActivities')}}</p>
          </b-card>
        </b-col>
      </b-row>

      <!-- Filter Button and Activities Table -->
      <b-row class="mb-3">
        <b-col lg="12" class="d-flex justify-content-between align-items-center mb-2">
          <h5 class="mb-0" style="font-size: 1rem; font-weight: 600;">{{$t('UserActivities')}}</h5>
          <b-button variant="primary" size="sm" @click="filterSidebar = true" style="font-size: 0.875rem;">
            <i class="i-Filter-2"></i> {{$t('Filter')}}
          </b-button>
        </b-col>
      </b-row>

      <!-- Activities Table -->
      <b-row>
        <b-col lg="12">
          <b-card style="font-size: 0.875rem;">
            <vue-good-table
              mode="remote"
              :columns="columns"
              :totalRows="totalRows"
              :rows="activities"
              @on-page-change="onPageChange"
              @on-per-page-change="onPerPageChange"
              @on-sort-change="onSortChange"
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
              <div slot="emptystate">
                <p class="text-center text-muted">{{$t('NoDataAvailable')}}</p>
              </div>
              <template slot="table-row" slot-scope="props">
                <span v-if="props.column.field == 'user'">
                  <div class="d-flex align-items-center">
                    <img
                      v-if="props.row.user && props.row.user.avatar"
                      :src="'/images/' + props.row.user.avatar"
                      class="rounded-circle mr-2"
                      width="40"
                      height="40"
                      alt=""
                    />
                    <div>
                      <strong style="font-size: 0.875rem;">{{ props.row.user ? props.row.user.username : $t('NA') }}</strong>
                      <br>
                      <small class="text-muted" style="font-size: 0.75rem;">{{ props.row.user ? props.row.user.email : $t('NA') }}</small>
                    </div>
                  </div>
                </span>

                <span v-else-if="props.column.field == 'device'">
                  <div>
                    <i :class="getDeviceIcon(props.row.device_type)"></i>
                    <strong style="font-size: 0.875rem;">{{ props.row.device_type || $t('NA') }}</strong>
                  </div>
                  <small class="text-muted" style="font-size: 0.75rem;">{{ props.row.platform || '' }} - {{ props.row.browser || '' }}</small>
                </span>

                <span v-else-if="props.column.field == 'location'">
                  <i class="i-Map-Marker mr-1" style="font-size: 0.875rem;"></i>
                  <span style="font-size: 0.875rem;">{{ props.row.location || $t('Unknown') }}</span>
                </span>

                <span v-else-if="props.column.field == 'ip_address'">
                  <code style="font-size: 0.8125rem;">{{ props.row.ip_address || $t('NA') }}</code>
                </span>

                <span v-else-if="props.column.field == 'action'">
                  <b-badge :variant="getActionBadgeVariant(props.row.action)">
                    {{ props.row.action || $t('NA') }}
                  </b-badge>
                </span>

                <span v-else-if="props.column.field == 'last_activity'">
                  {{ formatDate(props.row.last_activity) }}
                </span>

                <span v-else-if="props.column.field == 'status'">
                  <b-badge :variant="props.row.is_active ? 'success' : 'secondary'">
                    {{ props.row.is_active ? $t('Active') : $t('Inactive') }}
                  </b-badge>
                </span>

                <span v-else-if="props.column.field == 'actions'">
                  <a
                    @click="viewActivityDetails(props.row)"
                    class="cursor-pointer"
                    v-b-tooltip.hover
                    :title="$t('ViewDetails')"
                  >
                    <i class="i-Eye text-25 text-info"></i>
                  </a>
                </span>
              </template>
            </vue-good-table>
          </b-card>
        </b-col>
      </b-row>
    </div>

    <!-- Filter Sidebar -->
    <b-sidebar
      id="filter-sidebar"
      right
      shadow
      v-model="filterSidebar"
      title=""
      backdrop
      no-header
      width="350px"
    >
      <template #default="{ hide }">
        <div class="px-3 py-2" style="background: white; min-height: 100%;">
          <div class="d-flex justify-content-between align-items-center mb-3" style="border-bottom: 1px solid #e9ecef; padding-bottom: 0.75rem;">
            <h6 class="mb-0" style="font-size: 1rem; font-weight: 600;">{{$t('Filter')}}</h6>
            <b-button-close @click="hide" style="font-size: 1.25rem;"></b-button-close>
          </div>
          
          <div class="mt-3">
            <b-form-group :label="$t('FilterByUser')" style="font-size: 0.875rem;">
              <template #label>
                <label style="font-size: 0.875rem; font-weight: 500; color: #495057;">{{$t('FilterByUser')}}</label>
              </template>
              <v-select
                v-model="filters.user_id"
                :reduce="label => label.value"
                :placeholder="$t('AllUsers')"
                :options="users.map(u => ({label: u.username + ' (' + u.email + ')', value: u.id}))"
                style="font-size: 0.875rem;"
              />
            </b-form-group>

            <b-form-group :label="$t('FilterByAction')" style="font-size: 0.875rem;">
              <template #label>
                <label style="font-size: 0.875rem; font-weight: 500; color: #495057;">{{$t('FilterByAction')}}</label>
              </template>
              <v-select
                v-model="filters.action"
                :reduce="label => label.value"
                :placeholder="$t('AllActions')"
                :options="actionOptions"
                style="font-size: 0.875rem;"
              />
            </b-form-group>

            <b-form-group :label="$t('FilterByDevice')" style="font-size: 0.875rem;">
              <template #label>
                <label style="font-size: 0.875rem; font-weight: 500; color: #495057;">{{$t('FilterByDevice')}}</label>
              </template>
              <v-select
                v-model="filters.device_type"
                :reduce="label => label.value"
                :placeholder="$t('AllDevices')"
                :options="deviceOptions"
                style="font-size: 0.875rem;"
              />
            </b-form-group>

            <div class="mt-4 d-flex" style="gap: 0.5rem;">
              <b-button variant="primary" @click="applyFilters" block style="font-size: 0.875rem;">
                <i class="i-Filter-2"></i> {{$t('Apply_Filters') || $t('Filter')}}
              </b-button>
              <b-button variant="secondary" @click="resetFilters" block style="font-size: 0.875rem;">
                <i class="i-Refresh"></i> {{$t('Reset')}}
              </b-button>
            </div>
          </div>
        </div>
      </template>
    </b-sidebar>

    <!-- Activity Details Modal -->
    <b-modal
      id="activityDetailsModal"
      :title="$t('ActivityDetails')"
      hide-footer
      size="lg"
    >
      <div v-if="selectedActivity" style="font-size: 0.875rem;">
        <b-row>
          <b-col md="6">
            <h6 style="font-size: 0.9375rem; font-weight: 600;">{{$t('UserInformation')}}</h6>
            <table class="table table-sm" style="font-size: 0.875rem;">
              <tr>
                <td><strong>{{$t('Username')}}:</strong></td>
                <td>{{ selectedActivity.user ? selectedActivity.user.username : $t('NA') }}</td>
              </tr>
              <tr>
                <td><strong>{{$t('Email')}}:</strong></td>
                <td>{{ selectedActivity.user ? selectedActivity.user.email : $t('NA') }}</td>
              </tr>
              <tr>
                <td><strong>{{$t('Name')}}:</strong></td>
                <td>{{ selectedActivity.user ? (selectedActivity.user.firstname + ' ' + selectedActivity.user.lastname) : $t('NA') }}</td>
              </tr>
            </table>
          </b-col>
          <b-col md="6">
            <h6 style="font-size: 0.9375rem; font-weight: 600;">{{$t('DeviceInformation')}}</h6>
            <table class="table table-sm" style="font-size: 0.875rem;">
              <tr>
                <td><strong>{{$t('DeviceType')}}:</strong></td>
                <td>{{ selectedActivity.device_type || $t('NA') }}</td>
              </tr>
              <tr>
                <td><strong>{{$t('Platform')}}:</strong></td>
                <td>{{ selectedActivity.platform || $t('NA') }}</td>
              </tr>
              <tr>
                <td><strong>{{$t('Browser')}}:</strong></td>
                <td>{{ selectedActivity.browser || $t('NA') }} {{ selectedActivity.browser_version ? 'v' + selectedActivity.browser_version : '' }}</td>
              </tr>
            </table>
          </b-col>
        </b-row>
        <b-row class="mt-3">
          <b-col md="6">
            <h6 style="font-size: 0.9375rem; font-weight: 600;">{{$t('NetworkInformation')}}</h6>
            <table class="table table-sm" style="font-size: 0.875rem;">
              <tr>
                <td><strong>{{$t('IPAddress')}}:</strong></td>
                <td><code>{{ selectedActivity.ip_address || $t('NA') }}</code></td>
              </tr>
              <tr>
                <td><strong>{{$t('Location')}}:</strong></td>
                <td>{{ selectedActivity.location || $t('Unknown') }}</td>
              </tr>
            </table>
          </b-col>
          <b-col md="6">
            <h6 style="font-size: 0.9375rem; font-weight: 600;">{{$t('ActivityInformation')}}</h6>
            <table class="table table-sm" style="font-size: 0.875rem;">
              <tr>
                <td><strong>{{$t('Action')}}:</strong></td>
                <td>
                  <b-badge :variant="getActionBadgeVariant(selectedActivity.action)">
                    {{ selectedActivity.action || $t('NA') }}
                  </b-badge>
                </td>
              </tr>
              <tr>
                <td><strong>{{$t('Route')}}:</strong></td>
                <td>{{ selectedActivity.route || $t('NA') }}</td>
              </tr>
              <tr>
                <td><strong>{{$t('LastActivity')}}:</strong></td>
                <td>
                  <div>{{ formatDateFull(selectedActivity.last_activity) }}</div>
                  <small class="text-muted">({{ formatDate(selectedActivity.last_activity) }})</small>
                </td>
              </tr>
              <tr>
                <td><strong>{{$t('Status')}}:</strong></td>
                <td>
                  <b-badge :variant="selectedActivity.is_active ? 'success' : 'secondary'">
                    {{ selectedActivity.is_active ? $t('Active') : $t('Inactive') }}
                  </b-badge>
                </td>
              </tr>
            </table>
          </b-col>
        </b-row>
        
        <!-- All Activities for this User/Device -->
        <b-row class="mt-4">
          <b-col md="12">
            <h6 style="font-size: 0.9375rem; font-weight: 600;">{{$t('AllActivities')}} ({{ userActivities.length }})</h6>
            <div v-if="isLoadingActivities" class="text-center">
              <div class="spinner spinner-primary"></div>
            </div>
            <div v-else-if="userActivities.length > 0" class="table-responsive" style="max-height: 400px; overflow-y: auto;">
              <table class="table table-sm table-hover" style="font-size: 0.8125rem;">
                <thead class="thead-light sticky-top">
                  <tr>
                    <th style="font-size: 0.8125rem;">{{$t('Action')}}</th>
                    <th style="font-size: 0.8125rem;">{{$t('Route')}}</th>
                    <th style="font-size: 0.8125rem;">{{$t('IPAddress')}}</th>
                    <th style="font-size: 0.8125rem;">{{$t('LastActivity')}}</th>
                    <th style="font-size: 0.8125rem;">{{$t('Status')}}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="activity in userActivities" :key="activity.id" 
                      :class="{'table-info': activity.id === selectedActivity.id}">
                    <td>
                      <b-badge :variant="getActionBadgeVariant(activity.action)">
                        {{ activity.action || $t('NA') }}
                      </b-badge>
                    </td>
                    <td><small>{{ activity.route || $t('NA') }}</small></td>
                    <td><code>{{ activity.ip_address || $t('NA') }}</code></td>
                    <td>
                      <div>{{ formatDateFull(activity.last_activity) }}</div>
                      <small class="text-muted">({{ formatDate(activity.last_activity) }})</small>
                    </td>
                    <td>
                      <b-badge :variant="activity.is_active ? 'success' : 'secondary'">
                        {{ activity.is_active ? $t('Active') : $t('Inactive') }}
                      </b-badge>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div v-else class="text-center text-muted">
              <p>{{$t('NoActivitiesFound')}}</p>
            </div>
          </b-col>
        </b-row>
        
        <div class="mt-3 text-right">
          <b-button variant="secondary" @click="$bvModal.hide('activityDetailsModal')">
            {{$t('Close')}}
          </b-button>
        </div>
      </div>
    </b-modal>
  </div>
</template>

<script>
import NProgress from "nprogress";
import { mapGetters } from "vuex";
import moment from "moment";

export default {
  metaInfo: {
    title: "User Activity"
  },
  data() {
    return {
      isLoading: true,
      filterSidebar: false,
      activities: [],
      users: [],
      userActivities: [],
      isLoadingActivities: false,
      stats: {
        active_sessions: 0,
        total_devices: 0,
        total_logins: 0,
      },
      totalRows: 0,
      serverParams: {
        sort: {
          field: "last_activity",
          type: "desc"
        },
        page: 1
      },
      limit: 10,
      search: "",
      filters: {
        user_id: null,
        action: null,
        device_type: null,
      },
      actionOptions: [
        { label: this.$t("AllActions"), value: null },
        { label: this.$t("Login"), value: "login" },
        { label: this.$t("Logout"), value: "logout" },
        { label: this.$t("View"), value: "view" },
        { label: this.$t("Create"), value: "create" },
        { label: this.$t("Update"), value: "update" },
        { label: this.$t("Delete"), value: "delete" },
      ],
      deviceOptions: [
        { label: this.$t("AllDevices"), value: null },
        { label: this.$t("Desktop"), value: "desktop" },
        { label: this.$t("Mobile"), value: "mobile" },
        { label: this.$t("Tablet"), value: "tablet" },
      ],
      selectedActivity: null,
      columns: [
        {
          label: this.$t("User"),
          field: "user",
          sortable: false,
        },
        {
          label: this.$t("Device"),
          field: "device",
          sortable: false,
        },
        {
          label: this.$t("Location"),
          field: "location",
          sortable: false,
        },
        {
          label: this.$t("IPAddress"),
          field: "ip_address",
          sortable: false,
        },
        {
          label: this.$t("Action"),
          field: "action",
          sortable: true,
        },
        {
          label: this.$t("LastActivity"),
          field: "last_activity",
          sortable: true,
        },
        {
          label: this.$t("Status"),
          field: "status",
          sortable: false,
        },
        {
          label: this.$t("Actions"),
          field: "actions",
          sortable: false,
        },
      ],
    };
  },
  computed: {
    ...mapGetters(["currentUserPermissions"])
  },
  methods: {
    //----------------------------------- Get Activities ------------------------------\\
    Get_Activities(page) {
      this.isLoading = true;
      NProgress.start();
      NProgress.set(0.1);

      let params = {
        page: page,
        SortField: this.serverParams.sort.field,
        SortType: this.serverParams.sort.type,
        limit: this.limit,
      };

      if (this.filters.user_id) {
        params.user_id = this.filters.user_id;
      }
      if (this.filters.action) {
        params.action = this.filters.action;
      }
      if (this.filters.device_type) {
        params.device_type = this.filters.device_type;
      }

      axios
        .get("user_activities", { params })
        .then(response => {
          this.activities = response.data.activities || [];
          this.totalRows = response.data.totalRows || 0;
          NProgress.done();
          this.isLoading = false;
        })
        .catch(error => {
          console.error('Error fetching activities:', error);
          this.activities = [];
          this.totalRows = 0;
          NProgress.done();
          this.isLoading = false;
          this.makeToast('danger', this.$t('ErrorLoadingActivities') || 'Error loading activities', this.$t('Error'));
        });
    },

    //----------------------------------- Get Statistics ------------------------------\\
    Get_Stats() {
      let params = {};
      if (this.filters.user_id) {
        params.user_id = this.filters.user_id;
      }

      axios
        .get("user_activity_stats", { params })
        .then(response => {
          this.stats = response.data.stats || {
            active_sessions: 0,
            total_devices: 0,
            total_logins: 0,
          };
        })
        .catch(error => {
          console.error('Error fetching stats:', error);
          this.stats = {
            active_sessions: 0,
            total_devices: 0,
            total_logins: 0,
          };
        });
    },

    //----------------------------------- Get Users ------------------------------\\
    Get_Users() {
      axios
        .get("users?limit=-1")
        .then(response => {
          this.users = response.data.users || [];
        })
        .catch(error => {
          console.error(error);
        });
    },

    //----------------------------------- Revoke Activity ------------------------------\\
    revokeActivity(id) {
      this.$swal({
        title: this.$t("DeleteTitle"),
        text: this.$t("RevokeSessionConfirm"),
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        cancelButtonText: this.$t("Cancel"),
        confirmButtonText: this.$t("YesRevoke")
      }).then(result => {
        if (result.value) {
          // Optimistically remove the session from the table immediately
          const activityIndex = this.activities.findIndex(a => a.id === id);
          if (activityIndex !== -1) {
            // Remove from activities array
            this.activities.splice(activityIndex, 1);
            // Update total rows
            if (this.totalRows > 0) {
              this.totalRows--;
            }
            // Update stats immediately
            if (this.stats.active_sessions > 0) {
              this.stats.active_sessions--;
            }
          }
          
          // Also remove from userActivities if it exists there
          const userActivityIndex = this.userActivities.findIndex(a => a.id === id);
          if (userActivityIndex !== -1) {
            this.userActivities.splice(userActivityIndex, 1);
          }
          
          // If this is the selected activity, clear it
          if (this.selectedActivity && this.selectedActivity.id === id) {
            this.selectedActivity = null;
          }
          
          // Check if this is the current user's session
          const activity = this.activities.find(a => a.id === id);
          const currentUserId = this.$store.getters.currentUser?.id;
          const isCurrentUserSession = activity && activity.user_id === currentUserId;
          
          axios
            .post(`revoke_user_activity/${id}`)
            .then(response => {
              this.$swal(
                this.$t("Success"),
                this.$t("SessionRevoked") || "Session revoked successfully. User has been logged out.",
                "success"
              ).then(() => {
                // If this is the current user's session, log them out immediately
                if (isCurrentUserSession) {
                  // Clear token and redirect to login
                  this.$store.dispatch('auth/logout');
                } else {
                  // Refresh data to ensure consistency
                  this.Get_Activities(this.serverParams.page);
                  this.Get_Stats();
                  this.$bvModal.hide("activityDetailsModal");
                }
              });
            })
            .catch(error => {
              // If error, restore the activity by refreshing
              this.Get_Activities(this.serverParams.page);
              this.Get_Stats();
              this.$swal(
                this.$t("Error"),
                this.$t("ErrorRevokingSession") || "Error revoking session",
                "error"
              );
            });
        }
      });
    },

    //----------------------------------- View Activity Details ------------------------------\\
    viewActivityDetails(activity) {
      this.selectedActivity = activity;
      this.userActivities = [];
      this.isLoadingActivities = true;
      
      // Fetch all activities for this user/device
      let params = {
        user_id: activity.user_id,
        limit: 100, // Get more activities
      };
      
      // If we have a token_id, we can filter by device
      if (activity.token_id) {
        // We'll filter on the frontend since backend doesn't support token_id filter yet
      }
      
      axios
        .get("user_activities", { params })
        .then(response => {
          // Filter activities for the same user and optionally same device
          this.userActivities = (response.data.activities || []).filter(a => 
            a.user_id === activity.user_id
          );
          this.isLoadingActivities = false;
        })
        .catch(error => {
          console.error('Error fetching user activities:', error);
          this.userActivities = [];
          this.isLoadingActivities = false;
        });
      
      this.$bvModal.show("activityDetailsModal");
    },

    //----------------------------------- Format Date ------------------------------\\
    formatDate(date) {
      if (!date) return this.$t('NA') || "N/A";
      try {
        const momentDate = moment(date);
        if (!momentDate.isValid()) {
          // Try to parse as Date object if moment fails
          if (typeof date === 'string') {
            const d = new Date(date);
            if (!isNaN(d.getTime())) {
              const fallbackMoment = moment(d);
              if (fallbackMoment.isValid()) {
                const now = moment();
                const diffInHours = now.diff(fallbackMoment, 'hours');
                const diffInDays = now.diff(fallbackMoment, 'days');
                
                if (diffInHours < 1) {
                  const diffInMinutes = now.diff(fallbackMoment, 'minutes');
                  if (diffInMinutes < 1) {
                    return this.$t('JustNow') || 'Just now';
                  }
                  return `${diffInMinutes} ${diffInMinutes === 1 ? this.$t('MinuteAgo') : this.$t('MinutesAgo')}`;
                } else if (diffInHours < 24) {
                  return `${diffInHours} ${diffInHours === 1 ? this.$t('HourAgo') : this.$t('HoursAgo')}`;
                } else if (diffInDays < 7) {
                  return `${diffInDays} ${diffInDays === 1 ? this.$t('DayAgo') : this.$t('DaysAgo')}`;
                } else {
                  return fallbackMoment.format("MMM DD, YYYY HH:mm");
                }
              }
            }
          }
          return date;
        }
        
        const now = moment();
        const diffInHours = now.diff(momentDate, 'hours');
        const diffInDays = now.diff(momentDate, 'days');
        
        // Show relative time for recent activities (within 24 hours)
        if (diffInHours < 1) {
          const diffInMinutes = now.diff(momentDate, 'minutes');
          if (diffInMinutes < 1) {
            return this.$t('JustNow') || 'Just now';
          }
          return `${diffInMinutes} ${diffInMinutes === 1 ? this.$t('MinuteAgo') : this.$t('MinutesAgo')}`;
        } else if (diffInHours < 24) {
          return `${diffInHours} ${diffInHours === 1 ? this.$t('HourAgo') : this.$t('HoursAgo')}`;
        } else if (diffInDays < 7) {
          return `${diffInDays} ${diffInDays === 1 ? this.$t('DayAgo') : this.$t('DaysAgo')}`;
        } else {
          // For older dates, show full date and time
          return momentDate.format("MMM DD, YYYY HH:mm");
        }
      } catch (e) {
        console.error('Error formatting date:', e, date);
        return date;
      }
    },

    //----------------------------------- Format Date Full ------------------------------\\
    formatDateFull(date) {
      if (!date) return this.$t('NA') || "N/A";
      try {
        // Handle different date formats
        let momentDate;
        if (typeof date === 'string') {
          // Try parsing ISO format or other string formats
          momentDate = moment(date);
          if (!momentDate.isValid()) {
            // Try as Date object
            const d = new Date(date);
            if (!isNaN(d.getTime())) {
              momentDate = moment(d);
            }
          }
        } else {
          momentDate = moment(date);
        }
        
        if (!momentDate.isValid()) {
          console.warn('Invalid date:', date);
          // Fallback to simple formatting
          if (typeof date === 'string') {
            return date.replace('T', ' ').replace('.000000Z', '').substring(0, 19);
          }
          return date;
        }
        
        // Format as readable date
        return momentDate.format("MMMM DD, YYYY [at] HH:mm:ss");
      } catch (e) {
        console.error('Error formatting date:', e, date);
        // Fallback formatting
        if (typeof date === 'string') {
          try {
            const d = new Date(date);
            if (!isNaN(d.getTime())) {
              return d.toLocaleString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
              });
            }
          } catch (e2) {
            // Last resort - clean up ISO string
            return date.replace('T', ' ').replace('.000000Z', '').substring(0, 19);
          }
        }
        return date;
      }
    },

    //----------------------------------- Get Device Icon ------------------------------\\
    getDeviceIcon(deviceType) {
      switch (deviceType) {
        case "mobile":
          return "i-Phone text-25 text-primary";
        case "tablet":
          return "i-Tablet text-25 text-info";
        default:
          return "i-Computer text-25 text-success";
      }
    },

    //----------------------------------- Get Action Badge Variant ------------------------------\\
    getActionBadgeVariant(action) {
      switch (action) {
        case "login":
          return "success";
        case "logout":
          return "secondary";
        case "create":
          return "primary";
        case "update":
          return "warning";
        case "delete":
          return "danger";
        default:
          return "info";
      }
    },

    //----------------------------------- Reset Filters ------------------------------\\
    resetFilters() {
      this.filters = {
        user_id: null,
        action: null,
        device_type: null,
      };
      this.Get_Activities(1);
      this.filterSidebar = false;
    },

    //----------------------------------- Apply Filters ------------------------------\\
    applyFilters() {
      this.Get_Activities(1);
      this.filterSidebar = false;
    },

    //----------------------------------- Pagination ------------------------------\\
    onPageChange({ currentPage }) {
      if (this.serverParams.page !== currentPage) {
        this.serverParams.page = currentPage;
        this.Get_Activities(currentPage);
      }
    },

    onPerPageChange({ currentPerPage }) {
      this.limit = currentPerPage;
      this.Get_Activities(1);
    },

    onSortChange(params) {
      this.serverParams.sort.field = params[0].field;
      this.serverParams.sort.type = params[0].type;
      this.Get_Activities(this.serverParams.page);
    },

    //----------------------------------- Make Toast ------------------------------\\
    makeToast(variant, msg, title) {
      this.$bvToast.toast(msg, {
        title: title,
        variant: variant,
        solid: true,
      });
    },
  },
  mounted() {
    // Add custom styles for smaller fonts
    const style = document.createElement('style');
    style.textContent = `
      .user-activity-page {
        font-size: 0.875rem;
      }
      .user-activity-page .card-header {
        font-size: 0.9375rem;
        font-weight: 600;
      }
      .user-activity-page .table {
        font-size: 0.875rem;
      }
      .user-activity-page .table th {
        font-size: 0.8125rem;
        font-weight: 600;
      }
      .user-activity-page .table td {
        font-size: 0.875rem;
      }
      .user-activity-page .badge {
        font-size: 0.75rem;
        padding: 0.25rem 0.5rem;
      }
      .user-activity-page .vgt-table {
        font-size: 0.875rem;
      }
      .user-activity-page .vgt-table th {
        font-size: 0.8125rem;
      }
      .user-activity-page .vgt-table td {
        font-size: 0.875rem;
      }
    `;
    document.head.appendChild(style);
  },

  //----------------------------- Created Hook -------------------------------\\
  created() {
    this.Get_Activities(1);
    this.Get_Stats();
    this.Get_Users();
  }
};
</script>

