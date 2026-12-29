<template>
  <div class="ethiopian-date-picker">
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
        <div class="d-flex justify-content-between align-items-center mb-2">
          <b-button size="sm" variant="light" @click="prevMonth">
            ‹
          </b-button>
          <strong>
            {{ currentMonthName }} {{ currentYear }}
          </strong>
          <b-button size="sm" variant="light" @click="nextMonth">
            ›
          </b-button>
        </div>

        <div class="et-calendar-grid text-center mb-2">
          <div
            v-for="d in dayNames"
            :key="'d-' + d"
            class="et-calendar-cell et-calendar-header"
          >
            {{ d }}
          </div>
          <template v-for="(day, index) in monthDays">
            <div
              v-if="day === null"
              :key="`empty-${index}`"
              class="et-calendar-cell"
            ></div>
            <button
              v-else
              :key="day.key"
              type="button"
              class="et-calendar-cell et-calendar-day btn btn-sm"
              :class="{
                'btn-primary text-white': isSelected(day),
                'btn-outline-light': !isSelected(day)
              }"
              @click="selectDay(day)"
            >
              {{ day.day }}
            </button>
          </template>
        </div>

        <div class="text-right">
          <b-button size="sm" variant="outline-secondary" @click="close">
            {{ $t ? $t('Close') : 'Close' }}
          </b-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
// Kenat default export is the class, and monthNames is a named export.
// We'll also re‑implement the simple "days in Ethiopian month" helper here
// instead of relying on Kenat internals so that the component is stable
// across Kenat versions.
import Kenat, { monthNames, toEC, toGC } from 'kenat';

export default {
  name: 'EthiopianDatePicker',
  props: {
    /** v-model: Gregorian date in YYYY-MM-DD format */
    value: {
      type: String,
      default: ''
    },
    placeholder: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      open: false,
      currentYear: null,
      currentMonth: null,
      selectedDate: null // { year, month, day }
    };
  },
  computed: {
    displayValue() {
      if (!this.selectedDate) return '';
      try {
        const g = toGC(
          this.selectedDate.year,
          this.selectedDate.month,
          this.selectedDate.day
        );
        const et = new Kenat({ year: this.selectedDate.year, month: this.selectedDate.month, day: this.selectedDate.day });
        // Amharic month name + day + year
        return et.format({ lang: 'amharic', showWeekday: false, useGeez: false });
      } catch (e) {
        return '';
      }
    },
    dayNames() {
      // Ethiopian week starts Monday; keep short names
      return ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
    },
    monthDays() {
      if (!this.currentYear || !this.currentMonth) return [];
      const daysInMonth =
        this.currentMonth === 13
          ? (this.currentYear % 4 === 3 ? 6 : 5)
          : 30;
      
      // Calculate the weekday for the 1st of the month
      // Kenat weekday() returns 0=Sunday, 1=Monday, etc.
      // Ethiopian week starts Monday, so we need to adjust
      const firstDay = new Kenat({
        year: this.currentYear,
        month: this.currentMonth,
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
          key: `${this.currentYear}-${this.currentMonth}-${d}`,
          year: this.currentYear,
          month: this.currentMonth,
          day: d
        });
      }
      
      return result;
    },
    currentMonthName() {
      if (!this.currentMonth) return '';
      const amharicMonths = monthNames && monthNames.amharic ? monthNames.amharic : [];
      return amharicMonths[this.currentMonth - 1] || '';
    }
  },
  watch: {
    value: {
      immediate: true,
      handler(newVal) {
        if (!newVal) {
          this.initToToday();
          return;
        }
        const parts = newVal.split('-');
        if (parts.length === 3) {
          const y = parseInt(parts[0], 10);
          const m = parseInt(parts[1], 10);
          const d = parseInt(parts[2], 10);
          if (!isNaN(y) && !isNaN(m) && !isNaN(d)) {
            const eth = toEC(y, m, d);
            this.selectedDate = eth;
            this.currentYear = eth.year;
            this.currentMonth = eth.month;
            return;
          }
        }
        this.initToToday();
      }
    }
  },
  methods: {
    initToToday() {
      const today = new Date();
      const eth = toEC(
        today.getFullYear(),
        today.getMonth() + 1,
        today.getDate()
      );
      this.currentYear = eth.year;
      this.currentMonth = eth.month;
      this.selectedDate = null;
    },
    togglePopup() {
      this.open = !this.open;
    },
    close() {
      this.open = false;
    },
    prevMonth() {
      if (!this.currentYear || !this.currentMonth) {
        this.initToToday();
        return;
      }
      // Ethiopian months are simple: 1‑13, each 30 days except month 13.
      let m = this.currentMonth - 1;
      let y = this.currentYear;
      if (m < 1) {
        m = 13;
        y -= 1;
      }
      this.currentMonth = m;
      this.currentYear = y;
    },
    nextMonth() {
      if (!this.currentYear || !this.currentMonth) {
        this.initToToday();
        return;
      }
      let m = this.currentMonth + 1;
      let y = this.currentYear;
      if (m > 13) {
        m = 1;
        y += 1;
      }
      this.currentMonth = m;
      this.currentYear = y;
    },
    isSelected(day) {
      if (!this.selectedDate) return false;
      return (
        this.selectedDate.year === day.year &&
        this.selectedDate.month === day.month &&
        this.selectedDate.day === day.day
      );
    },
    selectDay(day) {
      this.selectedDate = {
        year: day.year,
        month: day.month,
        day: day.day
      };
      // Convert to Gregorian and emit as YYYY-MM-DD
      // Format directly without using Date object to avoid timezone issues
      const g = toGC(this.selectedDate.year, this.selectedDate.month, this.selectedDate.day);
      // Format as YYYY-MM-DD directly without timezone conversion
      const year = String(g.year).padStart(4, '0');
      const month = String(g.month).padStart(2, '0');
      const dayStr = String(g.day).padStart(2, '0');
      const iso = `${year}-${month}-${dayStr}`;
      this.$emit('input', iso);
      this.close();
    }
  }
};
</script>

<style scoped>
.et-calendar-popup {
  position: absolute;
  z-index: 1050;
  margin-top: 4px;
  min-width: 260px;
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
</style>


