# WorkPulse Dataverse Schema

This document defines the planned Dataverse tables for WorkPulse. The goal is to keep the Power Platform data model aligned with the React TypeScript models in `src/models/workpulse.ts`.

## Publisher Prefix

Use a solution publisher prefix such as `wp` for WorkPulse-specific tables and columns.

## Tables

### Employees

Stores employee profile details used across attendance, leave, and review workflows.

| Column | Schema Name | Type | Notes |
| --- | --- | --- | --- |
| Full Name | `wp_fullname` | Text | Required |
| Initials | `wp_initials` | Text | Required |
| Department | `wp_department` | Text | Required |
| Role | `wp_role` | Text | Required |
| Employment Status | `wp_employmentstatus` | Choice | Active, On Leave, Inactive |

### Shift Schedules

Stores planned shift windows used by Smart Attendance Integrity rules.

| Column | Schema Name | Type | Notes |
| --- | --- | --- | --- |
| Employee | `wp_employeeid` | Lookup | Related to Employees |
| Shift Date | `wp_shiftdate` | Date Only | Required |
| Start Time | `wp_starttime` | Text | Required |
| End Time | `wp_endtime` | Text | Required |

### Attendance Records

Stores daily time-in and time-out activity.

| Column | Schema Name | Type | Notes |
| --- | --- | --- | --- |
| Employee | `wp_employeeid` | Lookup | Related to Employees |
| Attendance Date | `wp_attendancedate` | Date Only | Required |
| Clock In | `wp_clockin` | Date and Time | Optional until punched |
| Clock Out | `wp_clockout` | Date and Time | Optional until punched |
| Hours Worked | `wp_hoursworked` | Decimal | Calculated by app logic |
| Attendance Status | `wp_attendancestatus` | Choice | Not Started, Clocked In, Completed, Late, Needs Review |

### Leave Requests

Stores employee leave submissions and approval decisions.

| Column | Schema Name | Type | Notes |
| --- | --- | --- | --- |
| Employee | `wp_employeeid` | Lookup | Related to Employees |
| Leave Type | `wp_leavetype` | Choice | Vacation, Sick Leave, Personal, Emergency |
| Start Date | `wp_startdate` | Date Only | Required |
| End Date | `wp_enddate` | Date Only | Required |
| Approval Status | `wp_approvalstatus` | Choice | Pending, Approved, Rejected |
| Reason | `wp_reason` | Multiple lines of text | Optional |

### Attendance Integrity Flags

Stores Smart Attendance Integrity outputs for manager review.

| Column | Schema Name | Type | Notes |
| --- | --- | --- | --- |
| Attendance Record | `wp_attendancerecordid` | Lookup | Related to Attendance Records |
| Rule Code | `wp_rulecode` | Text | Example: `LATE_CLOCK_IN` |
| Issue | `wp_issue` | Text | Human-readable flag title |
| Details | `wp_details` | Multiple lines of text | Rule explanation |
| Severity | `wp_severity` | Choice | Good, Warning, Danger |
| Review Status | `wp_reviewstatus` | Choice | Open, In Review, Resolved |
| Integrity Score Impact | `wp_scoreimpact` | Whole Number | Optional scoring metadata |

## Relationships

- One Employee has many Shift Schedules.
- One Employee has many Attendance Records.
- One Employee has many Leave Requests.
- One Attendance Record has many Attendance Integrity Flags.

## Integration Notes

- Keep the real `power.config.json` local and use `power.config.example.json` for the repo.
- Create these tables inside a dedicated WorkPulse solution.
- After tables exist, use the Power Apps code app tooling to add Dataverse data sources.
- Replace the mock data layer in `src/data/mockWorkpulseData.ts` with Dataverse-backed service calls during the integration phase.
