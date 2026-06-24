import type { TodayAttendance } from '../models/workpulse'
import { formatTime } from '../utils/dateFormat'

export const initialTodayAttendance: TodayAttendance = {
  state: 'not-started',
  clockIn: null,
  clockOut: null,
}

export const punchAttendance = (attendance: TodayAttendance, punchTime = new Date()): TodayAttendance => {
  if (attendance.state === 'not-started') {
    return {
      state: 'clocked-in',
      clockIn: formatTime(punchTime),
      clockOut: null,
    }
  }

  if (attendance.state === 'clocked-in') {
    return {
      ...attendance,
      state: 'clocked-out',
      clockOut: formatTime(punchTime),
    }
  }

  return attendance
}
