# Pipeline - Job Application Tracker

Pipeline is a responsive full-stack application for tracking job applications from Saved through Applied, Interview, Offer, and Rejected.

## Features
- Account registration and login with bcrypt password hashes and JWT sessions
- Create, edit, and delete applications
- Stage counts and proportional pipeline overview
- Company/role search and stage filtering
- Client and server validation
- Data isolation by authenticated user

## Run
```powershell
cd D:\Frigga-Cloud-Assessments\02-Software-Developer
npm.cmd install
npm.cmd start
```
Open `http://localhost:3000`.

Set `JWT_SECRET` to a strong random value before any shared deployment:
```powershell
$env:JWT_SECRET="replace-with-a-long-random-secret"
npm.cmd start
```

## Test
```powershell
npm.cmd test
```

## API
| Method | Path | Purpose |
|---|---|---|
| GET | `/api/health` | Health check |
| POST | `/api/auth/register` | Register |
| POST | `/api/auth/login` | Login |
| GET | `/api/applications` | List/search/filter own applications |
| GET | `/api/applications/stats/summary` | Stage totals |
| POST | `/api/applications` | Create |
| PUT | `/api/applications/:id` | Update |
| DELETE | `/api/applications/:id` | Delete |

## Code0 usage
Code0 was used through this Copilot SDK session to assist with architectural organization and test case drafting. All generated code was reviewed, installed, and verified locally. No Code0 result is claimed as an external platform test.
