import type { PunchState, TodayAttendance } from '../models/workpulse'

export const calculateIntegrityScore = (attendance: TodayAttendance) => {
  if (attendance.state === 'clocked-out') {
    return 96
  }

  if (attendance.state === 'clocked-in') {
    return 84
  }

  return 72
}

export const evaluateAttendanceIntegrity = (attendance: TodayAttendance) => {
  if (attendance.state === 'not-started') {
    return [
      {
        id: 'ready-for-first-punch',
        label: 'Ready for first punch',
        detail: 'No attendance record has been started for today.',
        tone: 'warning',
      },
    ] as const
  }

  if (attendance.state === 'clocked-in') {
    return [
      {
        id: 'active-shift',
        label: 'Active shift',
        detail: `Clocked in at ${attendance.clockIn}. Clock-out is still pending.`,
        tone: 'good',
      },
      {
        id: 'missing-clock-out-watch',
        label: 'Missing clock-out watch',
        detail: 'Record will need review if no clock-out is captured by shift end.',
        tone: 'warning',
      },
    ] as const
  }

  return [
    {
      id: 'completed-record',
      label: 'Completed record',
      detail: 'Clock-in and clock-out were captured for today.',
      tone: 'good',
    },
    {
      id: 'no-review-required',
      label: 'No review required',
      detail: 'No duplicate punch or short-shift pattern detected.',
      tone: 'good',
    },
  ] as const
}

export const getPunchActionLabel = (state: PunchState) => {
  if (state === 'not-started') {
    return 'Time In'
  }

  if (state === 'clocked-in') {
    return 'Time Out'
  }

  return 'Shift Complete'
}
