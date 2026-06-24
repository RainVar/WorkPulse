export type PunchState = 'not-started' | 'clocked-in' | 'clocked-out'

export type IntegrityTone = 'good' | 'warning' | 'danger'

export type Employee = {
  id: string
  name: string
  initials: string
  department: string
  role: string
}

export type ShiftSchedule = {
  id: string
  employeeId: string
  date: string
  startTime: string
  endTime: string
}

export type AttendanceRecord = {
  id: string
  employeeId: string
  date: string
  clockIn: string | null
  clockOut: string | null
  hoursWorked: number
  status: string
  tone: IntegrityTone
}

export type LeaveRequest = {
  id: string
  employeeId: string
  leaveType: string
  startDate: string
  endDate: string
  status: 'pending' | 'approved' | 'rejected'
}

export type IntegrityFlag = {
  id: string
  label: string
  detail: string
  tone: IntegrityTone
}

export type AdminStat = {
  label: string
  value: string
  trend: string
}

export type TodayAttendance = {
  state: PunchState
  clockIn: string | null
  clockOut: string | null
}
