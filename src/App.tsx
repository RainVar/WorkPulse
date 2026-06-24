import { useState } from 'react'
import {
  adminStats,
  attendanceHistory,
  currentEmployee,
  leaveRequests,
  todayShift,
  upcomingShifts,
} from './data/mockWorkpulseData'
import { initialTodayAttendance, punchAttendance } from './services/attendanceService'
import { buildReviewQueue } from './services/adminReviewService'
import {
  evaluateTodayAttendance,
  getPunchActionLabel,
} from './services/integrityRules'
import { formatHours, formatToday } from './utils/dateFormat'
import './App.css'

function App() {
  const [todayAttendance, setTodayAttendance] = useState(initialTodayAttendance)

  const integrityEvaluation = evaluateTodayAttendance(todayAttendance, todayShift)
  const integrityFlags = integrityEvaluation.flags
  const integrityScore = integrityEvaluation.score
  const reviewQueue = buildReviewQueue(attendanceHistory, todayShift, currentEmployee.name)
  const actionLabel = getPunchActionLabel(todayAttendance.state)

  const handlePunch = () => {
    setTodayAttendance((attendance) => punchAttendance(attendance))
  }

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
          <a href="#leave">Leave</a>
          <a href="#review">Review</a>
          <a href="#schedule">Schedule</a>
        </nav>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div>
            <p className="eyebrow">Employee workspace</p>
            <h2>Attendance command center</h2>
          </div>
          <div className="employee-chip" aria-label="Signed in employee">
            <span>{currentEmployee.initials}</span>
            <div>
              <strong>{currentEmployee.name}</strong>
              <small>{currentEmployee.department}</small>
            </div>
          </div>
        </header>

        <section className="dashboard-grid" id="today">
          <article className="attendance-panel">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">{formatToday()}</p>
                <h3>Today&apos;s shift</h3>
              </div>
              <span className={`status-pill ${todayAttendance.state}`}>{actionLabel}</span>
            </div>

            <div className="shift-summary">
              <div>
                <small>Scheduled shift</small>
                <strong>
                  {todayShift.startTime} - {todayShift.endTime}
                </strong>
              </div>
              <div>
                <small>Team</small>
                <strong>{currentEmployee.department}</strong>
              </div>
            </div>

            <button
              className="punch-button"
              disabled={todayAttendance.state === 'clocked-out'}
              onClick={handlePunch}
              type="button"
            >
              {actionLabel}
            </button>

            <div className="time-grid">
              <div>
                <small>Time in</small>
                <strong>{todayAttendance.clockIn ?? '--:--'}</strong>
              </div>
              <div>
                <small>Time out</small>
                <strong>{todayAttendance.clockOut ?? '--:--'}</strong>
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
                <div className={`flag ${flag.tone}`} key={flag.id}>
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
                <div className="record-row" key={record.id}>
                  <strong>{record.date}</strong>
                  <span>{record.clockIn ?? '--:--'}</span>
                  <span>{record.clockOut ?? '--:--'}</span>
                  <span>{formatHours(record.hoursWorked)}</span>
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

        <section className="feature-grid">
          <article className="feature-panel" id="leave">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">Leave workspace</p>
                <h3>Requests</h3>
              </div>
              <button className="secondary-button" type="button">New Request</button>
            </div>

            <div className="work-list">
              {leaveRequests.map((request) => (
                <div className="work-row" key={request.id}>
                  <div>
                    <strong>{request.employeeName}</strong>
                    <span>
                      {request.leaveType} - {request.startDate} to {request.endDate}
                    </span>
                  </div>
                  <span>{request.reason}</span>
                  <span className={`badge ${request.status === 'approved' ? 'good' : 'warning'}`}>
                    {request.status}
                  </span>
                </div>
              ))}
            </div>
          </article>

          <article className="feature-panel" id="review">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">Admin review</p>
                <h3>Integrity queue</h3>
              </div>
            </div>

            <div className="work-list">
              {reviewQueue.map((item) => (
                <div className="work-row" key={item.id}>
                  <div>
                    <strong>{item.employeeName}</strong>
                    <span>{item.issue}</span>
                  </div>
                  <span>{item.date}</span>
                  <span className={`badge ${item.severity}`}>{item.status}</span>
                </div>
              ))}
            </div>
          </article>

          <article className="feature-panel schedule-panel" id="schedule">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">Shift planning</p>
                <h3>Upcoming shifts</h3>
              </div>
            </div>

            <div className="schedule-strip">
              {upcomingShifts.map((shift) => (
                <div className="shift-card" key={shift.id}>
                  <small>{shift.id === todayShift.id ? formatToday() : shift.date}</small>
                  <strong>
                    {shift.startTime} - {shift.endTime}
                  </strong>
                  <span>{currentEmployee.department}</span>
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
