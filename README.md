# Groupd

[Workflow overview](#workflow-overview) · [Quick check](#quick-check)

Groupd is an assignment management app for student teams and instructors. Instructors organize courses, enroll students, publish assignments and review submission activity. Students join groups, track deadlines and submit work individually or for their team.

[Walkthrough video](https://drive.google.com/file/d/1ko1t882LokECXr65FtbrQ_PRZ9zroSwo/view?usp=drive_link)

| Student assignment | Instructor tracking |
| --- | --- |
| ![Student submission and assignment details](docs/screenshots/student-assignment-submission.png) | ![Instructor course workspace](docs/screenshots/admin-courses.png) |

## Run locally

From the repository root, start the app and MongoDB with Docker Compose.

```sh
docker compose up --build
```

Open the [app](http://localhost:3000) and check [the API](http://localhost:5000/api/v1/health). The hosted frontend uses a separate API and database and may take a moment to load.

Use a **fresh, disposable** MongoDB database to explore preloaded courses, groups and submissions. This seed resets existing application data.

```sh
docker compose exec backend npm run seed:simulation
```

Sign in as `admin@groupd.com` for the instructor view or `s1@groupd.com` for the student view. The seeded password for both accounts is `test@123`.

![Sign in to the course workspace.](docs/screenshots/login.png)

![Open a course from the student course list.](docs/screenshots/student-courses.png)

## Develop without containers

Use Node.js 22.12+ and a running MongoDB instance. Copy [backend/.env.example](backend/.env.example) to `backend/.env` and configure the MongoDB URL and local signing secrets. Use `http://localhost:5173` as the frontend's development origin.

Run the API in one terminal:

```sh
cd backend
npm ci
npm run dev
```

Run the UI in a second terminal:

```sh
cd frontend
npm ci
npm run dev
```

The [Vite UI](http://localhost:5173) proxies `/api/v1` to port 5000. Set `VITE_API_URL` to the full API base URL, including `/api/v1`, for a separately hosted frontend. Run `npm run lint` and `npm run build` from the frontend directory.

## How it fits together

| Area | Implementation |
| --- | --- |
| [Frontend](frontend/src) | React, React Router, Zustand and Axios with student and instructor workspaces |
| [API](backend/src) | Express, Mongoose and JWT sessions, with course, assignment, group and submission routes |
| [Submission flow](backend/src/routes/submission.routes.js) | Prepare and confirm a submission with a short-lived token and separate uniqueness rules for team and individual work |
| [Demo dataset](backend/seed_full_simulation.js) | Scenario seeding with course enrollment, assignments, teams and submissions |
| [Screenshots](docs/screenshots) | Student and instructor workflows |

## From assignment to submission

```mermaid
flowchart LR
  A["Instructor creates a course"] --> B["Enrolls students and publishes an assignment"]
  B --> C["Student or team prepares a submission"]
  C --> D["Finalize with confirmation"]
  D --> E["Instructor reviews the submission tracker"]
```

A course team can trace who has submitted in the same workspace students use to find assignments and coordinate group work.

![Review assignment instructions and submission status.](docs/screenshots/student-assignment.png)

![Submit work from the assignment page.](docs/screenshots/student-assignment-submission.png)

## Workflow overview

![Assignment workflow](docs/workflow.svg)

1. Open a course.
2. Find an assignment.
3. Submit the work.
4. Check its status.

## Quick check

1. Start the demo.
2. Sign in as a student.
3. Open an enrolled course.
4. Select an assignment.
5. Open its submission view.
6. Check the status after submission.

**Expected result.** The course lists its assignments. The submission view shows the status of the work.

**If the check fails.** If the assignment is missing, check the student’s course enrollment. For a group assignment, check the group membership.
