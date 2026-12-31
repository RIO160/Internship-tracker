# Internship / OJT Hour Calculator & Management — Formulas & MVP Guide

This document outlines the core calculation formulas, recommended MVP feature scope, and a minimal database schema for building an internship/OJT hour tracker and management app.

---

## 1. Core Formulas

### A. Daily Time Tracking
Store timestamps in **minutes** (or decimal hours) to avoid base-60 arithmetic bugs when subtracting `HH:MM`.

* **Total Elapsed Time (Hours):**
  $$\text{Elapsed} = \frac{\text{TimeOut}_{\text{min}} - \text{TimeIn}_{\text{min}}}{60}$$
  *(Tip: if night shifts exist and $\text{TimeOut} < \text{TimeIn}$, add $1440$ minutes / 24 hours before subtracting.)*

* **Net Rendered Hours (with break deduction & daily cap):**
  $$\text{Rendered} = \min\Big(\max(0,\; \text{Elapsed} - \text{BreakHours}),\; \text{MaxDailyCap}\Big)$$
  *Example:* `07:42` to `17:15` = 9.55 hrs minus 1 hr lunch = 8.55 hrs, capped at `8.00` if OT isn't allowed.

* **Late Minutes (optional, for DTR reports):**
  $$\text{Late}_{\text{min}} = \max(0,\; \text{TimeIn}_{\text{min}} - (\text{ShiftStart}_{\text{min}} + \text{GracePeriod}_{\text{min}}))$$

* **Undertime Hours:**
  $$\text{Undertime} = \max(0,\; \text{DailyQuota} - \text{Rendered})$$

---

### B. Progress & Balance

* **Total Rendered Hours:**
  $$\text{TotalRendered} = \sum_{i=1}^{n} \text{Rendered}_i$$
  *(Only sum rows where `status = 'counted'` or `'approved'`, so voided/missing-punch rows don't inflate the total.)*

* **Remaining Hours:**
  $$\text{Remaining} = \max(0,\; \text{RequiredHours} - \text{TotalRendered})$$

* **Completion Percentage:**
  $$\text{Progress \%} = \min\left(100,\; \frac{\text{TotalRendered}}{\text{RequiredHours}} \times 100\right)$$

---

### C. Projection & Completion Date

* **Workdays Needed:**
  $$\text{DaysNeeded} = \left\lceil \frac{\text{Remaining}}{\text{ExpectedDailyHours}} \right\rceil$$

* **Projected End Date (Iterative Calendar Loop):**
  Instead of multiplying by `7/5`, loop day-by-day from the `StartDate` and subtract `ExpectedDailyHours` only when:
  1. The day is in the user's `WorkDays` array (e.g., Mon–Fri or Mon–Sat), **AND**
  2. The date is **not** in `Holidays` or `ExcludedDates` (company shutdowns/leaves).
  Stop when `Remaining <= 0` — that date is the exact finish date.

* **Required Daily Hours to Hit a Target Deadline ("What-If"):**
  $$\text{RequiredDaily} = \frac{\text{Remaining}}{\text{AvailableWorkdaysBetween(Today, TargetDate)}}$$
  *(Useful for showing students whether they need OT or Saturday shifts to finish on time.)*

---

## 2. Recommended MVP Feature Scope

Keep v1 focused on the 4 things interns actually struggle with every week:

1. **Profile & Goal Setup**
   * Required OJT hours (e.g., `400`, `480`, `600`).
   * Default shift schedule (e.g., `8:00 AM – 5:00 PM`, `1 hr` break, Mon–Fri, daily cap toggle for OT).
   * Start date and optional target end date.

2. **DTR / Daily Log Entry**
   * One-tap **Time In / Time Out** button + manual entry form (for backfilling old timesheets).
   * Row statuses: `Counted`, `Absent`, `Holiday`, `Voided`, or `Incomplete` (e.g., has Time In but no Time Out).
   * Optional short `Task / Logbook Note` field per day (makes weekly accomplishment reports much easier later).

3. **Dashboard & End-Date Calculator**
   * Progress bar: `Rendered / Required`, `Remaining Hours`, and `Days Rendered` (calendar days vs. full-day equivalents).
   * Dynamic **Projected Finish Date** using the iterative calendar loop.
   * **Holiday / Blackout Date manager** (pre-load local holidays + let users toggle company-specific off days).
   * Simple **"What-If" slider**: adjust daily hours (e.g., 8 hrs → 9 hrs OT) or add Saturdays to see how much earlier the end date moves.

4. **Export / Backup**
   * One-click **CSV / PDF Timesheet export** with summary totals (Regular, Late/Undertime, Rendered, Balance) that matches what school coordinators ask for.

### What to Save for v2 (Skip for MVP)
* Company/HR approval portals and supervisor accounts
* GPS / geofencing or biometric QR clock-in
* AI-generated weekly narrative reports from daily logbook notes
* Cloud sync across devices (start with `localStorage` / SQLite / Supabase free tier so you can ship fast)

---

## 3. Minimal Database Schema (3 Tables)

| Table | Key Fields |
| :--- | :--- |
| **`internships`** | `id`, `title`, `required_hours`, `default_daily_hours`, `break_minutes`, `work_days` (e.g. `[1,2,3,4,5]`), `allow_ot` (bool), `start_date`, `target_end_date` |
| **`time_logs`** | `id`, `internship_id`, `work_date`, `time_in`, `time_out`, `break_minutes`, `rendered_hours`, `undertime_hours`, `status`, `notes` |
| **`non_working_days`** | `id`, `internship_id`, `date`, `label` (e.g., "New Year's Day"), `type` (`holiday` / `shutdown` / `leave`) |