import type { AttendanceRecord, ReviewItem, ShiftSchedule } from '../models/workpulse'
import { evaluateAttendanceRecord } from './integrityRules'

export const buildReviewQueue = (
  records: AttendanceRecord[],
  shift: Pick<ShiftSchedule, 'startTime' | 'endTime'>,
  employeeName: string,
): ReviewItem[] =>
  records.flatMap((record) =>
    evaluateAttendanceRecord(record, shift).map((flag) => ({
      id: `${record.id}-${flag.ruleCode}`,
      employeeName,
      issue: flag.label,
      date: record.date,
      severity: flag.tone,
      status: flag.tone === 'danger' ? 'in-review' : 'open',
    })),
  )
