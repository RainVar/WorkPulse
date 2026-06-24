import { useState } from 'react'
import './App.css'

type PunchState = 'not-started' | 'clocked-in' | 'clocked-out'
type IntegrityTone = 'good' | 'warning' | 'danger'

type AttendanceRecord = {
  date: string
  clockIn: string
  clockOut: string
  hours: string
  status: string
  tone: IntegrityTone
}

type IntegrityFlag = {
  label: string
  detail: string
  tone: IntegrityTone
}

const attendanceHistory: AttendanceRecord[] = [
  {
    date: 'Jun 24',
    clockIn: '8:57 AM',
    clockOut: '5:34 PM',
    hours: '8h 37m',
    status: 'On time',
    tone: 'good',
  },
  {
    date: 'Jun 23',
    clockIn: '9:18 AM',
    clockOut: '5:10 PM',
    hours: '7h 52m',
    status: 'Late',
    tone: 'warning',
  },
  {
    date: 'Jun 22',
    clockIn: '9:01 AM',
    clockOut: '2:46 PM',
    hours: '5h 45m',
    status: 'Short shift',
    tone: 'danger',
  },
]

const adminStats = [
  { label: 'Present today', value: '42', trend: '+6 from yesterday' },
  { label: 'Late arrivals', value: '5', trend: '2 need review' },
  { label: 'Pending leave', value: '8', trend: '3 urgent' },
  { label: 'Integrity alerts', value: '4', trend: '1 high priority' },
]

const formatTime = (date: Date) =>
  date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })

function getIntegrityFlags(state: PunchState, clockIn: string | null): IntegrityFlag[] {
  if (state === 'not-started') {
    return [
      {
        label: 'Ready for first punch',
        detail: 'No attendance record has been started for today.',
        tone: 'warning',
      },
    ]
  }

  if (state === 'clocked-in') {
    return [
      {
        label: 'Active shift',
        detail: `Clocked in at ${clockIn}. Clock-out is still pending.`,
        tone: 'good',
      },
      {
        label: 'Missing clock-out watch',
        detail: 'Record will need review if no clock-out is captured by shift end.',
        tone: 'warning',
      },
    ]
  }

  return [
    {
      label: 'Completed record',
      detail: 'Clock-in and clock-out were captured for today.',
      tone: 'good',
    },
    {
      label: 'No review required',
      detail: 'No duplicate punch or short-shift pattern detected.',
      tone: 'good',
    },
  ]
}

function App() {
  const [punchState, setPunchState] = useState<PunchState>('not-started')
  const [clockInTime, setClockInTime] = useState<string | null>(null)
  const [clockOutTime, setClockOutTime] = useState<string | null>(null)

  const integrityFlags = getIntegrityFlags(punchState, clockInTime)
  const integrityScore = punchState === 'clocked-out' ? 96 : punchState === 'clocked-in' ? 84 : 72
  const today = new Date().toLocaleDateString([], {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })

  const handlePunch = () => {
    if (punchState === 'not-started') {
      setClockInTime(formatTime(new Date()))
      setPunchState('clocked-in')
      return
    }

    if (punchState === 'clocked-in') {
      setClockOutTime(formatTime(new Date()))
      setPunchState('clocked-out')
    }
  }

  const actionLabel =
    punchState === 'not-started'
      ? 'Time In'
      : punchState === 'clocked-in'
        ? 'Time Out'
        : 'Shift Complete'

  return (
    <main className="app-shell">
      <aside className="sidebar" aria-label="WorkPulse navigation">
        <div className="brand-block">
          <span className="brand-mark">W</span>
          <div>
            <p className="eyebrow">Power Apps Code App</p>
            <h1>WorkPulse</h1>
          </div>
        </div>

        <nav className="nav-list">
          <a className="active" href="#today">Today</a>
          <a href="#history">History</a>
          <a href="#admin">Admin</a>
        </nav>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div>
            <p className="eyebrow">Employee workspace</p>
            <h2>Attendance command center</h2>
          </div>
          <div className="employee-chip" aria-label="Signed in employee">
            <span>PA</span>
            <div>
              <strong>Peter Abangan</strong>
              <small>Product Operations</small>
            </div>
          </div>
        </header>

        <section className="dashboard-grid" id="today">
          <article className="attendance-panel">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">{today}</p>
                <h3>Today&apos;s shift</h3>
              </div>
              <span className={`status-pill ${punchState}`}>{actionLabel}</span>
            </div>

            <div className="shift-summary">
              <div>
                <small>Scheduled shift</small>
                <strong>9:00 AM - 5:00 PM</strong>
              </div>
              <div>
                <small>Team</small>
                <strong>Operations</strong>
              </div>
            </div>

            <button
              className="punch-button"
              disabled={punchState === 'clocked-out'}
              onClick={handlePunch}
              type="button"
            >
              {actionLabel}
            </button>

            <div className="time-grid">
              <div>
                <small>Time in</small>
                <strong>{clockInTime ?? '--:--'}</strong>
              </div>
              <div>
                <small>Time out</small>
                <strong>{clockOutTime ?? '--:--'}</strong>
              </div>
            </div>
          </article>

          <article className="integrity-panel">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">Smart Attendance Integrity</p>
                <h3>Review signal</h3>
              </div>
              <strong className="score">{integrityScore}</strong>
            </div>

            <div className="meter" aria-label={`Integrity score ${integrityScore}`}>
              <span style={{ width: `${integrityScore}%` }} />
            </div>

            <div className="flag-list">
              {integrityFlags.map((flag) => (
                <div className={`flag ${flag.tone}`} key={flag.label}>
                  <strong>{flag.label}</strong>
                  <span>{flag.detail}</span>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="lower-grid">
          <article className="history-panel" id="history">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">Recent records</p>
                <h3>Attendance history</h3>
              </div>
            </div>

            <div className="record-list">
              {attendanceHistory.map((record) => (
                <div className="record-row" key={record.date}>
                  <strong>{record.date}</strong>
                  <span>{record.clockIn}</span>
                  <span>{record.clockOut}</span>
                  <span>{record.hours}</span>
                  <span className={`badge ${record.tone}`}>{record.status}</span>
                </div>
              ))}
            </div>
          </article>

          <article className="admin-panel" id="admin">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">Manager preview</p>
                <h3>Daily summary</h3>
              </div>
            </div>

            <div className="stat-grid">
              {adminStats.map((stat) => (
                <div className="stat-tile" key={stat.label}>
                  <small>{stat.label}</small>
                  <strong>{stat.value}</strong>
                  <span>{stat.trend}</span>
                </div>
              ))}
            </div>
          </article>
        </section>
      </section>
    </main>
  )
}

export default App
