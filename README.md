# WorkPulse

WorkPulse is a portfolio-ready employee attendance and leave management app built with Vite, React, Power Apps code apps, and Dataverse.

## Goal

The goal is to build a polished business app that demonstrates practical Power Platform skills through a realistic HR operations use case.

WorkPulse should showcase:

- React UI development
- Vite-based modern frontend setup
- Power Apps code app workflow
- Dataverse-backed data modeling
- Real-world attendance and leave logic
- Admin reporting and approval workflows
- Smart data validation for suspicious attendance activity

## Core Features

- Employee sign-in and sign-out
- Daily attendance tracking
- Leave request submission
- Attendance history view
- Manager/admin dashboard
- Leave approval or rejection
- Summary stats for present, late, absent, and leave counts

## Standout Feature

### Smart Attendance Integrity

WorkPulse should go beyond basic time tracking by flagging attendance records that need review.

Example integrity checks:

- Late clock-ins based on the employee's scheduled shift
- Missed clock-outs
- Duplicate punches
- Suspiciously short shifts
- Attendance records that need manager review

This feature makes the app feel more like a real internal HR tool and gives the portfolio project a stronger story than a standard time-in/time-out tracker.

## Suggested Stack

- Frontend: Vite + React
- Platform: Power Apps code app
- Data: Dataverse
- Workflow automation: Power Automate

## Setup Checklist

Before coding, confirm the local development environment is ready:

1. Install Visual Studio Code
2. Install Node.js LTS
3. Install Git
4. Install VS Code extensions:
   - ESLint
   - Prettier
   - Power Platform Tools
5. Install the Power Apps SDK and code app CLI:

```powershell
npm install -g @microsoft/power-apps
npm install -g @microsoft/power-apps-cli
```

6. Confirm the CLI works:

```powershell
power-apps --help
```

If `power-apps` is not recognized after installing `@microsoft/power-apps`, install `@microsoft/power-apps-cli` directly. The SDK package may install successfully without exposing the CLI command globally.

7. Confirm the target Power Platform environment has:
   - Power Apps code apps enabled
   - Dataverse available
   - Permission to create and run apps

8. Initialize the code app after signing in and choosing the target environment:

```powershell
power-apps login
power-apps init --display-name "WorkPulse" --environment-id <your-environment-id>
```

The Vite dev server may warn that `power.config.json` is missing before this step. That file is expected after the code app is initialized against a Power Platform environment.

## First Version Scope

Keep the first version focused on:

1. Employee time in / time out
2. Attendance history
3. Leave request form
4. Admin summary dashboard
5. Smart Attendance Integrity flags
6. Dataverse table setup

## Planned Dataverse Tables

- Employees
- Attendance Records
- Leave Requests
- Shift Schedules
- Attendance Integrity Flags

See `docs/dataverse-schema.md` for the planned table columns, relationships, and integration notes.

## Portfolio Positioning

This project is meant to be a professional sample, not just a demo. The final result should look like a real internal tool a company would actually use.

Resume-friendly summary:

> Built WorkPulse, a Power Apps code app using Vite, React, and Dataverse to manage employee attendance, leave requests, and smart attendance integrity checks through a modern admin dashboard.
