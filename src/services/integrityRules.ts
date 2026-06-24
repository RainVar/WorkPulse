import type {
  AttendanceRecord,
  IntegrityFlag,
  IntegrityTone,
  PunchState,
  ShiftSchedule,
  TodayAttendance,
} from '../models/workpulse'

const lateGraceMinutes = 5
const shortShiftHours = 6

const scorePenaltyByTone: Record<IntegrityTone, number> = {
  good: 0,
  warning: 12,
  danger: 24,
}

const parseTimeToMinutes = (time: string | null) => {
  if (!time) {
    return null
  }

  const match = time.match(/^(\d{1,2}):(\d{2})\s?(AM|PM)$/i)

  if (!match) {
    return null
  }

  const [, rawHour, rawMinutes, rawPeriod] = match
  const hour = Number(rawHour)
  const minutes = Number(rawMinutes)
  const period = rawPeriod.toUpperCase()
  const normalizedHour = hour === 12 ? 0 : hour
  const hourOffset = period === 'PM' ? 12 : 0

  return (normalizedHour + hourOffset) * 60 + minutes
}

const buildFlag = (
  ruleCode: string,
  label: string,
  detail: string,
  tone: IntegrityTone,
): IntegrityFlag => ({
  id: ruleCode,
  label,
  detail,
  tone,
  ruleCode,
})

export const calculateScoreFromFlags = (flags: IntegrityFlag[]) => {
  const score = flags.reduce((total, flag) => total - scorePenaltyByTone[flag.tone], 100)

  return Math.max(score, 40)
}

export const evaluateTodayAttendance = (
  attendance: TodayAttendance,
  shift: Pick<ShiftSchedule, 'startTime' | 'endTime'>,
) => {
  if (attendance.state === 'not-started') {
    const flags = [
      buildFlag(
        'NO_PUNCH_STARTED',
        'Ready for first punch',
        'No attendance record has been started for today.',
        'warning',
      ),
    ]

    return { flags, score: calculateScoreFromFlags(flags) }
  }

  const flags: IntegrityFlag[] = []
  const clockInMinutes = parseTimeToMinutes(attendance.clockIn)
  const shiftStartMinutes = parseTimeToMinutes(shift.startTime)

  if (
    clockInMinutes !== null &&
    shiftStartMinutes !== null &&
    clockInMinutes > shiftStartMinutes + lateGraceMinutes
  ) {
    flags.push(
      buildFlag(
        'LATE_CLOCK_IN',
        'Late clock-in',
        `Clock-in is more than ${lateGraceMinutes} minutes after the scheduled start.`,
        'warning',
      ),
    )
  } else {
    flags.push(
      buildFlag('ON_TIME_CLOCK_IN', 'On-time clock-in', 'Clock-in is within the scheduled grace period.', 'good'),
    )
  }

  if (attendance.state === 'clocked-in') {
    flags.push(
      buildFlag(
        'CLOCK_OUT_PENDING',
        'Clock-out pending',
        `Clocked in at ${attendance.clockIn}. Record stays open until time out.`,
        'warning',
      ),
    )

    return { flags, score: calculateScoreFromFlags(flags) }
  }

  const clockOutMinutes = parseTimeToMinutes(attendance.clockOut)

  if (clockInMinutes !== null && clockOutMinutes !== null) {
    const hoursWorked = (clockOutMinutes - clockInMinutes) / 60

    if (hoursWorked < shortShiftHours) {
      flags.push(
        buildFlag(
          'SHORT_SHIFT',
          'Short shift',
          `Worked ${hoursWorked.toFixed(1)} hours, below the ${shortShiftHours}-hour review threshold.`,
          'danger',
        ),
      )
    } else {
      flags.push(
        buildFlag('SHIFT_DURATION_OK', 'Shift duration looks normal', 'Worked hours meet the review threshold.', 'good'),
      )
    }
  }

  flags.push(buildFlag('COMPLETE_RECORD', 'Completed record', 'Clock-in and clock-out were captured.', 'good'))

  return { flags, score: calculateScoreFromFlags(flags) }
}

export const evaluateAttendanceRecord = (
  record: AttendanceRecord,
  shift: Pick<ShiftSchedule, 'startTime' | 'endTime'>,
) => {
  if (!record.clockIn) {
    return [
      buildFlag('MISSING_CLOCK_IN', 'Missing clock-in', 'Attendance record has no clock-in time.', 'danger'),
    ]
  }

  if (!record.clockOut) {
    return [
      buildFlag('MISSING_CLOCK_OUT', 'Missing clock-out', 'Attendance record has no clock-out time.', 'warning'),
    ]
  }

  return evaluateTodayAttendance(
    {
      state: 'clocked-out',
      clockIn: record.clockIn,
      clockOut: record.clockOut,
    },
    shift,
  ).flags.filter((flag) => flag.tone !== 'good')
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
