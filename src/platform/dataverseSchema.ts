type DataverseColumnType =
  | 'Text'
  | 'Choice'
  | 'DateOnly'
  | 'DateTime'
  | 'Decimal'
  | 'Lookup'
  | 'MultilineText'
  | 'WholeNumber'

type DataverseColumn = {
  displayName: string
  schemaName: string
  type: DataverseColumnType
  required?: boolean
  relatedTable?: string
  choices?: string[]
}

type DataverseTable = {
  displayName: string
  schemaName: string
  description: string
  columns: DataverseColumn[]
}

export const dataverseSchema: DataverseTable[] = [
  {
    displayName: 'Employees',
    schemaName: 'wp_employee',
    description: 'Stores employee profile details used by attendance, leave, and review workflows.',
    columns: [
      { displayName: 'Full Name', schemaName: 'wp_fullname', type: 'Text', required: true },
      { displayName: 'Initials', schemaName: 'wp_initials', type: 'Text', required: true },
      { displayName: 'Department', schemaName: 'wp_department', type: 'Text', required: true },
      { displayName: 'Role', schemaName: 'wp_role', type: 'Text', required: true },
      {
        displayName: 'Employment Status',
        schemaName: 'wp_employmentstatus',
        type: 'Choice',
        required: true,
        choices: ['Active', 'On Leave', 'Inactive'],
      },
    ],
  },
  {
    displayName: 'Shift Schedules',
    schemaName: 'wp_shiftschedule',
    description: 'Stores planned working windows used to validate late arrivals and expected clock-outs.',
    columns: [
      {
        displayName: 'Employee',
        schemaName: 'wp_employeeid',
        type: 'Lookup',
        relatedTable: 'wp_employee',
        required: true,
      },
      { displayName: 'Shift Date', schemaName: 'wp_shiftdate', type: 'DateOnly', required: true },
      { displayName: 'Start Time', schemaName: 'wp_starttime', type: 'Text', required: true },
      { displayName: 'End Time', schemaName: 'wp_endtime', type: 'Text', required: true },
    ],
  },
  {
    displayName: 'Attendance Records',
    schemaName: 'wp_attendancerecord',
    description: 'Stores daily employee clock-in and clock-out records.',
    columns: [
      {
        displayName: 'Employee',
        schemaName: 'wp_employeeid',
        type: 'Lookup',
        relatedTable: 'wp_employee',
        required: true,
      },
      { displayName: 'Attendance Date', schemaName: 'wp_attendancedate', type: 'DateOnly', required: true },
      { displayName: 'Clock In', schemaName: 'wp_clockin', type: 'DateTime' },
      { displayName: 'Clock Out', schemaName: 'wp_clockout', type: 'DateTime' },
      { displayName: 'Hours Worked', schemaName: 'wp_hoursworked', type: 'Decimal' },
      {
        displayName: 'Attendance Status',
        schemaName: 'wp_attendancestatus',
        type: 'Choice',
        required: true,
        choices: ['Not Started', 'Clocked In', 'Completed', 'Late', 'Needs Review'],
      },
    ],
  },
  {
    displayName: 'Leave Requests',
    schemaName: 'wp_leaverequest',
    description: 'Stores employee leave requests and approval status.',
    columns: [
      {
        displayName: 'Employee',
        schemaName: 'wp_employeeid',
        type: 'Lookup',
        relatedTable: 'wp_employee',
        required: true,
      },
      {
        displayName: 'Leave Type',
        schemaName: 'wp_leavetype',
        type: 'Choice',
        required: true,
        choices: ['Vacation', 'Sick Leave', 'Personal', 'Emergency'],
      },
      { displayName: 'Start Date', schemaName: 'wp_startdate', type: 'DateOnly', required: true },
      { displayName: 'End Date', schemaName: 'wp_enddate', type: 'DateOnly', required: true },
      {
        displayName: 'Approval Status',
        schemaName: 'wp_approvalstatus',
        type: 'Choice',
        required: true,
        choices: ['Pending', 'Approved', 'Rejected'],
      },
      { displayName: 'Reason', schemaName: 'wp_reason', type: 'MultilineText' },
    ],
  },
  {
    displayName: 'Attendance Integrity Flags',
    schemaName: 'wp_attendanceintegrityflag',
    description: 'Stores rule-generated review signals for attendance anomalies.',
    columns: [
      {
        displayName: 'Attendance Record',
        schemaName: 'wp_attendancerecordid',
        type: 'Lookup',
        relatedTable: 'wp_attendancerecord',
        required: true,
      },
      { displayName: 'Rule Code', schemaName: 'wp_rulecode', type: 'Text', required: true },
      { displayName: 'Issue', schemaName: 'wp_issue', type: 'Text', required: true },
      { displayName: 'Details', schemaName: 'wp_details', type: 'MultilineText' },
      {
        displayName: 'Severity',
        schemaName: 'wp_severity',
        type: 'Choice',
        required: true,
        choices: ['Good', 'Warning', 'Danger'],
      },
      {
        displayName: 'Review Status',
        schemaName: 'wp_reviewstatus',
        type: 'Choice',
        required: true,
        choices: ['Open', 'In Review', 'Resolved'],
      },
      { displayName: 'Integrity Score Impact', schemaName: 'wp_scoreimpact', type: 'WholeNumber' },
    ],
  },
]
