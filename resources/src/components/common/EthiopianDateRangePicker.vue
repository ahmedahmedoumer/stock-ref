<template>
  <div class="ethiopian-date-range-picker">
    <b-input-group>
      <b-form-input
        :placeholder="placeholder"
        :value="displayValue"
        readonly
        @focus="open = true"
        @click="open = true"
      />
      <b-input-group-append>
        <b-button variant="outline-secondary" @click="togglePopup">
          <i class="i-Calendar"></i>
        </b-button>
      </b-input-group-append>
    </b-input-group>

    <div v-if="open" class="et-calendar-popup card">
      <div class="card-body p-2">
        <div class="row">
          <!-- Start Date Calendar -->
          <div class="col-6">
            <div class="d-flex justify-content-between align-items-center mb-2">
              <b-button size="sm" variant="light" @click="prevStartMonth">
                ‹
              </b-button>
              <strong>
                {{ startMonthName || '' }} {{ startYear || '' }}
              </strong>
              <b-button size="sm" variant="light" @click="nextStartMonth">
                ›
              </b-button>
            </div>

            <div class="et-calendar-grid text-center mb-2">
              <div
                v-for="d in dayNames"
                :key="'start-d-' + d"
                class="et-calendar-cell et-calendar-header"
              >
                {{ d }}
              </div>
              <template v-for="(day, index) in startMonthDays">
                <div
                  v-if="day === null"
                  :key="`start-empty-${index}`"
                  class="et-calendar-cell"
                ></div>
                <button
                  v-else
                  :key="day.key"
                  type="button"
                  class="et-calendar-cell et-calendar-day btn btn-sm"
                  :class="{
                    'btn-primary text-white': isStartSelected(day),
                    'btn-outline-light': !isStartSelected(day),
                    'disabled': selectedEndDate && isAfterEnd(day)
                  }"
                  @click="selectStartDay(day)"
                >
                  {{ day.day }}
                </button>
              </template>
            </div>
          </div>

          <!-- End Date Calendar -->
          <div class="col-6">
            <div class="d-flex justify-content-between align-items-center mb-2">
              <b-button size="sm" variant="light" @click="prevEndMonth">
                ‹
              </b-button>
              <strong>
                {{ endMonthName || '' }} {{ endYear || '' }}
              </strong>
              <b-button size="sm" variant="light" @click="nextEndMonth">
                ›
              </b-button>
            </div>

            <div class="et-calendar-grid text-center mb-2">
              <div
                v-for="d in dayNames"
                :key="'end-d-' + d"
                class="et-calendar-cell et-calendar-header"
              >
                {{ d }}
              </div>
              <template v-for="(day, index) in endMonthDays">
                <div
                  v-if="day === null"
                  :key="`end-empty-${index}`"
                  class="et-calendar-cell"
                ></div>
                <button
                  v-else
                  :key="day.key"
                  type="button"
                  class="et-calendar-cell et-calendar-day btn btn-sm"
                  :class="{
                    'btn-primary text-white': isEndSelected(day),
                    'btn-outline-light': !isEndSelected(day),
                    'disabled': selectedStartDate && isBeforeStart(day)
                  }"
                  @click="selectEndDay(day)"
                >
                  {{ day.day }}
                </button>
              </template>
            </div>
          </div>
        </div>

        <div class="text-right mt-2">
          <b-button size="sm" variant="outline-secondary" @click="close">
            {{ $t ? $t('Close') : 'Close' }}
          </b-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Kenat, { monthNames, toEC, toGC } from 'kenat';

export default {
  name: 'EthiopianDateRangePicker',
  props: {
    /** v-model: Object with startDate and endDate in YYYY-MM-DD format */
    value: {
      type: Object,
      default() {
        return {
          startDate: '',
          endDate: ''
        };
      }
    },
    placeholder: {
      type: String,
      default: ''
    }
  },
  data() {
    // Initialize with default values to prevent template errors
    // Don't call toEC here as it might not be available yet or could cause issues
    return {
      open: false,
      startYear: 2016, // Will be updated in created()
      startMonth: 1,
      endYear: 2016,
      endMonth: 1,
      selectedStartDate: null, // { year, month, day }
      selectedEndDate: null // { year, month, day }
    };
  },
  computed: {
    displayValue() {
      try {
        if (!this.selectedStartDate && !this.selectedEndDate) return '';
        const start = this.formatDate(this.selectedStartDate);
        const end = this.formatDate(this.selectedEndDate);
        if (start && end) {
          return `${start} - ${end}`;
        }
        return start || end || '';
      } catch (e) {
        console.error('Error in displayValue:', e);
        return '';
      }
    },
    dayNames() {
      return ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
    },
    startMonthDays() {
      try {
        if (!this.startYear || !this.startMonth) return [];
        const daysInMonth =
          this.startMonth === 13
            ? (this.startYear % 4 === 3 ? 6 : 5)
            : 30;
        
        // Calculate the weekday for the 1st of the month
        // Kenat weekday() returns 0=Sunday, 1=Monday, etc.
        // Ethiopian week starts Monday, so we need to adjust
        const firstDay = new Kenat({
          year: this.startYear,
          month: this.startMonth,
          day: 1
        });
        let weekday = firstDay.weekday(); // 0=Sunday, 1=Monday, ..., 6=Saturday
        
        // Convert to Ethiopian week (Monday=0, Tuesday=1, ..., Sunday=6)
        // If weekday is 0 (Sunday), it becomes 6; otherwise subtract 1
        const ethiopianWeekday = weekday === 0 ? 6 : weekday - 1;
        
        // Create array with empty cells before the first day
        const result = [];
        for (let i = 0; i < ethiopianWeekday; i++) {
          result.push(null); // Empty cell for alignment
        }
        
        // Add the actual days
        for (let d = 1; d <= daysInMonth; d++) {
          result.push({
            key: `start-${this.startYear}-${this.startMonth}-${d}`,
            year: this.startYear,
            month: this.startMonth,
            day: d
          });
        }
        
        return result;
      } catch (e) {
        console.error('Error in startMonthDays:', e);
        return [];
      }
    },
    endMonthDays() {
      try {
        if (!this.endYear || !this.endMonth) return [];
        const daysInMonth =
          this.endMonth === 13
            ? (this.endYear % 4 === 3 ? 6 : 5)
            : 30;
        
        // Calculate the weekday for the 1st of the month
        // Kenat weekday() returns 0=Sunday, 1=Monday, etc.
        // Ethiopian week starts Monday, so we need to adjust
        const firstDay = new Kenat({
          year: this.endYear,
          month: this.endMonth,
          day: 1
        });
        let weekday = firstDay.weekday(); // 0=Sunday, 1=Monday, ..., 6=Saturday
        
        // Convert to Ethiopian week (Monday=0, Tuesday=1, ..., Sunday=6)
        // If weekday is 0 (Sunday), it becomes 6; otherwise subtract 1
        const ethiopianWeekday = weekday === 0 ? 6 : weekday - 1;
        
        // Create array with empty cells before the first day
        const result = [];
        for (let i = 0; i < ethiopianWeekday; i++) {
          result.push(null); // Empty cell for alignment
        }
        
        // Add the actual days
        for (let d = 1; d <= daysInMonth; d++) {
          result.push({
            key: `end-${this.endYear}-${this.endMonth}-${d}`,
            year: this.endYear,
            month: this.endMonth,
            day: d
          });
        }
        
        return result;
      } catch (e) {
        console.error('Error in endMonthDays:', e);
        return [];
      }
    },
    startMonthName() {
      if (!this.startMonth || this.startMonth < 1 || this.startMonth > 13) return '';
      try {
        const amharicMonths = monthNames && monthNames.amharic ? monthNames.amharic : [];
        if (Array.isArray(amharicMonths) && amharicMonths.length >= this.startMonth) {
          return amharicMonths[this.startMonth - 1] || '';
        }
      } catch (e) {
        console.error('Error getting start month name:', e);
      }
      return `Month ${this.startMonth}`;
    },
    endMonthName() {
      if (!this.endMonth || this.endMonth < 1 || this.endMonth > 13) return '';
      try {
        const amharicMonths = monthNames && monthNames.amharic ? monthNames.amharic : [];
        if (Array.isArray(amharicMonths) && amharicMonths.length >= this.endMonth) {
          return amharicMonths[this.endMonth - 1] || '';
        }
      } catch (e) {
        console.error('Error getting end month name:', e);
      }
      return `Month ${this.endMonth}`;
    }
  },
  watch: {
    value: {
      immediate: true,
      deep: true,
      handler(newVal) {
        try {
          if (!newVal || (typeof newVal !== 'object') || (!newVal.startDate && !newVal.endDate)) {
            this.initToToday();
            return;
          }
          if (newVal.startDate && newVal.startDate.trim() !== '') {
            const parts = newVal.startDate.split('-');
            if (parts.length === 3) {
              const y = parseInt(parts[0], 10);
              const m = parseInt(parts[1], 10);
              const d = parseInt(parts[2], 10);
              if (!isNaN(y) && !isNaN(m) && !isNaN(d) && y > 0 && m > 0 && d > 0) {
                try {
                  const eth = toEC(y, m, d);
                  if (eth && eth.year && eth.month && eth.day) {
                    this.selectedStartDate = eth;
                    this.startYear = eth.year;
                    this.startMonth = eth.month;
                  }
                } catch (e) {
                  console.error('Error converting start date to Ethiopian:', e);
                }
              }
            }
          }
          if (newVal.endDate && newVal.endDate.trim() !== '') {
            const parts = newVal.endDate.split('-');
            if (parts.length === 3) {
              const y = parseInt(parts[0], 10);
              const m = parseInt(parts[1], 10);
              const d = parseInt(parts[2], 10);
              if (!isNaN(y) && !isNaN(m) && !isNaN(d) && y > 0 && m > 0 && d > 0) {
                try {
                  const eth = toEC(y, m, d);
                  if (eth && eth.year && eth.month && eth.day) {
                    this.selectedEndDate = eth;
                    this.endYear = eth.year;
                    this.endMonth = eth.month;
                  }
                } catch (e) {
                  console.error('Error converting end date to Ethiopian:', e);
                }
              }
            }
          }
        } catch (e) {
          console.error('Error in EthiopianDateRangePicker watch:', e);
          this.initToToday();
        }
      }
    }
  },
  created() {
    // Initialize years and months early to prevent template errors
    try {
      if (!this.startYear || !this.startMonth) {
        const today = new Date();
        const eth = toEC(today.getFullYear(), today.getMonth() + 1, today.getDate());
        if (eth && eth.year && eth.month) {
          this.startYear = eth.year;
          this.startMonth = eth.month;
          this.endYear = eth.year;
          this.endMonth = eth.month;
        }
      }
    } catch (e) {
      console.error('Error in created hook:', e);
      // Fallback values
      this.startYear = 2016;
      this.startMonth = 1;
      this.endYear = 2016;
      this.endMonth = 1;
    }
  },
  mounted() {
    // Ensure initialization if value is not set
    try {
      if (!this.value || (typeof this.value === 'object' && !this.value.startDate && !this.value.endDate)) {
        this.initToToday();
      }
    } catch (e) {
      console.error('Error in mounted hook:', e);
    }
  },
  methods: {
    formatDate(ethDate) {
      if (!ethDate) return '';
      try {
        const et = new Kenat({
          year: ethDate.year,
          month: ethDate.month,
          day: ethDate.day
        });
        return et.format({ lang: 'amharic', showWeekday: false, useGeez: false });
      } catch (e) {
        return '';
      }
    },
    initToToday() {
      try {
        const today = new Date();
        const eth = toEC(today.getFullYear(), today.getMonth() + 1, today.getDate());
        if (eth && eth.year && eth.month) {
          this.startYear = eth.year;
          this.startMonth = eth.month;
          this.endYear = eth.year;
          this.endMonth = eth.month;
          this.selectedStartDate = null;
          this.selectedEndDate = null;
        } else {
          // Fallback to reasonable defaults
          this.startYear = 2016; // Approximate Ethiopian year
          this.startMonth = 1;
          this.endYear = 2016;
          this.endMonth = 1;
          this.selectedStartDate = null;
          this.selectedEndDate = null;
        }
      } catch (e) {
        console.error('Error in initToToday:', e);
        // Fallback to reasonable defaults
        this.startYear = 2016;
        this.startMonth = 1;
        this.endYear = 2016;
        this.endMonth = 1;
        this.selectedStartDate = null;
        this.selectedEndDate = null;
      }
    },
    togglePopup() {
      this.open = !this.open;
    },
    close() {
      this.open = false;
    },
    prevStartMonth() {
      if (!this.startYear || !this.startMonth) {
        this.initToToday();
        return;
      }
      let m = this.startMonth - 1;
      let y = this.startYear;
      if (m < 1) {
        m = 13;
        y -= 1;
      }
      this.startMonth = m;
      this.startYear = y;
    },
    nextStartMonth() {
      if (!this.startYear || !this.startMonth) {
        this.initToToday();
        return;
      }
      let m = this.startMonth + 1;
      let y = this.startYear;
      if (m > 13) {
        m = 1;
        y += 1;
      }
      this.startMonth = m;
      this.startYear = y;
    },
    prevEndMonth() {
      if (!this.endYear || !this.endMonth) {
        this.initToToday();
        return;
      }
      let m = this.endMonth - 1;
      let y = this.endYear;
      if (m < 1) {
        m = 13;
        y -= 1;
      }
      this.endMonth = m;
      this.endYear = y;
    },
    nextEndMonth() {
      if (!this.endYear || !this.endMonth) {
        this.initToToday();
        return;
      }
      let m = this.endMonth + 1;
      let y = this.endYear;
      if (m > 13) {
        m = 1;
        y += 1;
      }
      this.endMonth = m;
      this.endYear = y;
    },
    isStartSelected(day) {
      if (!this.selectedStartDate) return false;
      return (
        this.selectedStartDate.year === day.year &&
        this.selectedStartDate.month === day.month &&
        this.selectedStartDate.day === day.day
      );
    },
    isEndSelected(day) {
      if (!this.selectedEndDate) return false;
      return (
        this.selectedEndDate.year === day.year &&
        this.selectedEndDate.month === day.month &&
        this.selectedEndDate.day === day.day
      );
    },
    isBeforeStart(day) {
      if (!this.selectedStartDate) return false;
      if (day.year < this.selectedStartDate.year) return true;
      if (day.year > this.selectedStartDate.year) return false;
      if (day.month < this.selectedStartDate.month) return true;
      if (day.month > this.selectedStartDate.month) return false;
      return day.day < this.selectedStartDate.day;
    },
    isAfterEnd(day) {
      if (!this.selectedEndDate) return false;
      if (day.year > this.selectedEndDate.year) return true;
      if (day.year < this.selectedEndDate.year) return false;
      if (day.month > this.selectedEndDate.month) return true;
      if (day.month < this.selectedEndDate.month) return false;
      return day.day > this.selectedEndDate.day;
    },
    compareEthiopianDates(eth1, eth2) {
      if (eth1.year !== eth2.year) return eth1.year - eth2.year;
      if (eth1.month !== eth2.month) return eth1.month - eth2.month;
      return eth1.day - eth2.day;
    },
    selectStartDay(day) {
      this.selectedStartDate = {
        year: day.year,
        month: day.month,
        day: day.day
      };
      // If end date is before start date, clear it
      if (this.selectedEndDate && this.compareEthiopianDates(this.selectedEndDate, this.selectedStartDate) < 0) {
        this.selectedEndDate = null;
      }
      this.emitUpdate();
    },
    selectEndDay(day) {
      this.selectedEndDate = {
        year: day.year,
        month: day.month,
        day: day.day
      };
      // If start date is after end date, clear it
      if (this.selectedStartDate && this.compareEthiopianDates(this.selectedEndDate, this.selectedStartDate) < 0) {
        this.selectedStartDate = null;
      }
      this.emitUpdate();
    },
    emitUpdate() {
      try {
        const result = {
          startDate: '',
          endDate: ''
        };
        if (this.selectedStartDate && this.selectedStartDate.year && this.selectedStartDate.month && this.selectedStartDate.day) {
          try {
            const g = toGC(
              this.selectedStartDate.year,
              this.selectedStartDate.month,
              this.selectedStartDate.day
            );
            if (g && g.year && g.month && g.day) {
              // Format as YYYY-MM-DD directly without timezone conversion to avoid date shifts
              const year = String(g.year).padStart(4, '0');
              const month = String(g.month).padStart(2, '0');
              const dayStr = String(g.day).padStart(2, '0');
              result.startDate = `${year}-${month}-${dayStr}`;
            }
          } catch (e) {
            console.error('Error converting start date to Gregorian:', e);
          }
        }
        if (this.selectedEndDate && this.selectedEndDate.year && this.selectedEndDate.month && this.selectedEndDate.day) {
          try {
            const g = toGC(
              this.selectedEndDate.year,
              this.selectedEndDate.month,
              this.selectedEndDate.day
            );
            if (g && g.year && g.month && g.day) {
              // Format as YYYY-MM-DD directly without timezone conversion to avoid date shifts
              const year = String(g.year).padStart(4, '0');
              const month = String(g.month).padStart(2, '0');
              const dayStr = String(g.day).padStart(2, '0');
              result.endDate = `${year}-${month}-${dayStr}`;
            }
          } catch (e) {
            console.error('Error converting end date to Gregorian:', e);
          }
        }
        this.$emit('input', result);
        this.$emit('update', result);
      } catch (e) {
        console.error('Error in emitUpdate:', e);
      }
    }
  }
};
</script>

<style scoped>
.et-calendar-popup {
  position: absolute;
  z-index: 1050;
  margin-top: 4px;
  min-width: 520px;
}

.et-calendar-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  grid-auto-rows: 32px;
  gap: 2px;
}

.et-calendar-cell {
  font-size: 0.75rem;
}

.et-calendar-header {
  font-weight: 600;
}

.et-calendar-day {
  padding: 0;
}

.et-calendar-day.disabled {
  opacity: 0.3;
  cursor: not-allowed;
}
</style>

