import type {
  AdminStat,
  AttendanceRecord,
  Employee,
  LeaveRequest,
  ReviewItem,
  ShiftSchedule,
} from '../models/workpulse'

export const currentEmployee: Employee = {
  id: 'emp-peter-abangan',
  name: 'Peter Abangan',
  initials: 'PA',
  department: 'Product Operations',
  role: 'Operations Associate',
}

export const todayShift: ShiftSchedule = {
  id: 'shift-today',
  employeeId: currentEmployee.id,
  date: new Date().toISOString(),
  startTime: '9:00 AM',
  endTime: '5:00 PM',
}

export const upcomingShifts: ShiftSchedule[] = [
  todayShift,
  {
    id: 'shift-jun-26',
    employeeId: currentEmployee.id,
    date: 'Jun 26',
    startTime: '9:00 AM',
    endTime: '5:00 PM',
  },
  {
    id: 'shift-jun-27',
    employeeId: currentEmployee.id,
    date: 'Jun 27',
    startTime: '10:00 AM',
    endTime: '6:00 PM',
  },
]

export const attendanceHistory: AttendanceRecord[] = [
  {
    id: 'att-2026-06-24',
    employeeId: currentEmployee.id,
    date: 'Jun 24',
    clockIn: '8:57 AM',
    clockOut: '5:34 PM',
    hoursWorked: 8.62,
    status: 'On time',
    tone: 'good',
  },
  {
    id: 'att-2026-06-23',
    employeeId: currentEmployee.id,
    date: 'Jun 23',
    clockIn: '9:18 AM',
    clockOut: '5:10 PM',
    hoursWorked: 7.87,
    status: 'Late',
    tone: 'warning',
  },
  {
    id: 'att-2026-06-22',
    employeeId: currentEmployee.id,
    date: 'Jun 22',
    clockIn: '9:01 AM',
    clockOut: '2:46 PM',
    hoursWorked: 5.75,
    status: 'Short shift',
    tone: 'danger',
  },
]

export const leaveRequests: LeaveRequest[] = [
  {
    id: 'leave-001',
    employeeId: currentEmployee.id,
    employeeName: currentEmployee.name,
    leaveType: 'Vacation',
    startDate: 'Jul 3',
    endDate: 'Jul 5',
    status: 'pending',
    reason: 'Family travel',
  },
  {
    id: 'leave-002',
    employeeId: 'emp-maria-santos',
    employeeName: 'Maria Santos',
    leaveType: 'Sick leave',
    startDate: 'Jun 28',
    endDate: 'Jun 28',
    status: 'approved',
    reason: 'Medical appointment',
  },
  {
    id: 'leave-003',
    employeeId: 'emp-jordan-lee',
    employeeName: 'Jordan Lee',
    leaveType: 'Personal',
    startDate: 'Jul 1',
    endDate: 'Jul 1',
    status: 'pending',
    reason: 'Government document renewal',
  },
]

export const reviewQueue: ReviewItem[] = [
  {
    id: 'review-001',
    employeeName: 'Nina Cruz',
    issue: 'Missed clock-out',
    date: 'Today',
    severity: 'warning',
    status: 'open',
  },
  {
    id: 'review-002',
    employeeName: 'Leo Martin',
    issue: 'Short shift below 6 hours',
    date: 'Jun 24',
    severity: 'danger',
    status: 'in-review',
  },
  {
    id: 'review-003',
    employeeName: 'Peter Abangan',
    issue: 'Late arrival pattern',
    date: 'Jun 23',
    severity: 'warning',
    status: 'open',
  },
]

export const adminStats: AdminStat[] = [
  { label: 'Present today', value: '42', trend: '+6 from yesterday' },
  { label: 'Late arrivals', value: '5', trend: '2 need review' },
  { label: 'Pending leave', value: String(leaveRequests.length + 7), trend: '3 urgent' },
  { label: 'Integrity alerts', value: '4', trend: '1 high priority' },
]
