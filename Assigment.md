🧪 Task API Testing Assignment

## 📌 Overview

This project is a **Task Management REST API** built using Express.

The goal of this assignment was to:

- Understand the codebase  
- Write unit & integration tests using Jest and Supertest  
- Identify and fix bugs  
- Add a new feature (**Task Assignment**)  
- Improve API reliability through testing  

---

# 🏗️ Tech Stack

- **Backend:** Node.js, Express  
- **Testing:** Jest, Supertest  

---

# 📂 Project Structure


src/
├── app.js
├── routes/
│ └── tasks.js
├── services/
│ └── taskService.js
├── utils/
│ └── validators.js

tests/
└── taskService.test.js


---

# 🚀 API Endpoints Tested

| Method | Endpoint               | Description            |
|--------|------------------------|------------------------|
| GET    | /tasks                 | Get all tasks          |
| POST   | /tasks                 | Create task            |
| GET    | /tasks?status=todo     | Filter by status       |
| GET    | /tasks?page=1&limit=2  | Pagination             |
| PUT    | /tasks/:id             | Update task            |
| DELETE | /tasks/:id             | Delete task            |
| PATCH  | /tasks/:id/complete    | Mark as complete       |
| PATCH  | /tasks/:id/assign      | Assign task ✅ (New)   |
| GET    | /tasks/stats           | Task statistics        |

---

# ✅ Tests Implemented

## ✔ Core Functionality

- GET `/tasks` → returns empty array  
- POST `/tasks` → creates task  
- POST invalid → returns **400**  

---

## ✔ Filtering & Pagination

- Exact status filtering  
- Pagination returns correct data  
- Default values handled  

---

## ✔ Update & Delete

- PUT updates task  
- PUT invalid → **400**  
- DELETE success → **204**  
- DELETE invalid → **404**  

---

## ✔ Completion Feature

- Marks task as `done`  
- Adds `completedAt`  
- Handles invalid ID  

---

## ✔ Stats Endpoint

Returns:

```json
{
  "todo": 1,
  "in_progress": 1,
  "done": 1,
  "overdue": 0
}
✔ New Feature: Assign Task ✅
Endpoint
PATCH /tasks/:id/assign
Body
{
  "assignee": "John"
}
Behavior
Assigns user to task
Allows reassignment
Validates empty input
Returns updated task
Tests Covered
Assign user successfully
Empty assignee → 400
Invalid ID → 404
Reassignment works
🐞 Bugs Found & Fixed
❌ Bug 1: Status Filtering

Problem

t.status.includes(status)

Fix

t.status === status
❌ Bug 2: Pagination Logic

Problem

offset = page * limit

Fix

offset = (page - 1) * limit
❌ Bug 3: Stats Key Mismatch

Problem

in_process

Fix

in_progress
❌ Bug 4: Undefined Priority

Problem

priority // used but not defined

Fix

priority = 'medium'
📊 Test Coverage
✔ Unit Tests
✔ Integration Tests
✔ Edge Cases Covered

Coverage:

Statements: ~95%
Branches: ~89%
Functions: ~93%
Lines: ~95%
⚠️ Edge Cases Covered
Empty title
Invalid status/priority
Invalid task ID
Empty assignee
Reassignment
Pagination limits
❓ Questions Before Production
Should invalid status return error instead of empty array?
Should pagination have a max limit?
Should assignee support multiple users?
Should authentication be added?
🚀 Future Improvements
Add database (MongoDB/PostgreSQL)
Add authentication (JWT)
Add validation library (Joi/Zod)
Add logging & monitoring
Add Docker support
Add CI/CD pipeline
▶️ How to Run
npm install
npm start

Run tests:

npm test

Run coverage:

npm run coverage
✅ Final Result
✔ 22/22 Tests Passing
✔ ~95% Coverage
✔ Bugs Fixed
✔ New Feature Added
✔ Clean Architecture
🏁 Conclusion

This assignment demonstrates:

Backend testing using Jest & Supertest
Debugging real-world issues
Writing maintainable APIs
Building production-ready features

