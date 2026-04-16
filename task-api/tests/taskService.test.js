const request = require("supertest");
const app = require("../src/app");
const taskService = require("../src/services/taskService");

beforeEach(() => {
  taskService._reset();
});

describe("Task API Full Test Suite", () => {

  //  GET all tasks
  test("GET /tasks should return 200 and empty array", async () => {
    const res = await request(app).get("/tasks");
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual([]);
  });

  //  CREATE
  test("POST /tasks should create a task", async () => {
    const res = await request(app)
      .post("/tasks")
      .send({ title: "Learn Jest" });

    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe("Learn Jest");
    expect(res.body).toHaveProperty("id");
  });

  //  Empty title
  test("POST /tasks should fail if title is empty", async () => {
    const res = await request(app)
      .post("/tasks")
      .send({ title: "" });

    expect(res.statusCode).toBe(400);
  });

  //  Invalid status (CREATE)
  test("POST /tasks should fail for invalid status", async () => {
    const res = await request(app)
      .post("/tasks")
      .send({ title: "Task", status: "wrong" });

    expect(res.statusCode).toBe(400);
  });

  //  Invalid priority (CREATE)
  test("POST /tasks should fail for invalid priority", async () => {
    const res = await request(app)
      .post("/tasks")
      .send({ title: "Task", priority: "urgent" });

    expect(res.statusCode).toBe(400);
  });

  //  Invalid dueDate (CREATE)
  test("POST /tasks should fail for invalid dueDate", async () => {
    const res = await request(app)
      .post("/tasks")
      .send({ title: "Task", dueDate: "not-a-date" });

    expect(res.statusCode).toBe(400);
  });

  //  FILTER
  test("GET /tasks?status=todo should filter correctly", async () => {
    await request(app).post("/tasks").send({ title: "Task 1", status: "todo" });
    await request(app).post("/tasks").send({ title: "Task 2", status: "done" });

    const res = await request(app).get("/tasks?status=todo");

    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBe(1);
    expect(res.body[0].status).toBe("todo");
  });

  //  Partial match should NOT work
  test("GET /tasks?status=do should return empty", async () => {
    await request(app).post("/tasks").send({ title: "Task 1", status: "todo" });

    const res = await request(app).get("/tasks?status=do");

    expect(res.body.length).toBe(0);
  });

  //  PAGINATION
  test("GET /tasks pagination should return limited tasks", async () => {
    await request(app).post("/tasks").send({ title: "Task1" });
    await request(app).post("/tasks").send({ title: "Task2" });
    await request(app).post("/tasks").send({ title: "Task3" });

    const res = await request(app).get("/tasks?page=1&limit=2");

    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBe(2);
  });

  //  UPDATE
  test("PUT /tasks/:id should update task", async () => {
    const createRes = await request(app)
      .post("/tasks")
      .send({ title: "Old Task" });

    const res = await request(app)
      .put(`/tasks/${createRes.body.id}`)
      .send({ title: "Updated Task" });

    expect(res.statusCode).toBe(200);
    expect(res.body.title).toBe("Updated Task");
  });

  //  UPDATE invalid title
  test("PUT /tasks/:id should fail for empty title", async () => {
    const createRes = await request(app)
      .post("/tasks")
      .send({ title: "Task" });

    const res = await request(app)
      .put(`/tasks/${createRes.body.id}`)
      .send({ title: "" });

    expect(res.statusCode).toBe(400);
  });

  //  UPDATE invalid status
  test("PUT /tasks/:id should fail for invalid status", async () => {
    const createRes = await request(app)
      .post("/tasks")
      .send({ title: "Task" });

    const res = await request(app)
      .put(`/tasks/${createRes.body.id}`)
      .send({ status: "wrong" });

    expect(res.statusCode).toBe(400);
  });

  //  UPDATE invalid priority
  test("PUT /tasks/:id should fail for invalid priority", async () => {
    const createRes = await request(app)
      .post("/tasks")
      .send({ title: "Task" });

    const res = await request(app)
      .put(`/tasks/${createRes.body.id}`)
      .send({ priority: "bad" });

    expect(res.statusCode).toBe(400);
  });

  //  UPDATE invalid dueDate
  test("PUT /tasks/:id should fail for invalid dueDate", async () => {
    const createRes = await request(app)
      .post("/tasks")
      .send({ title: "Task" });

    const res = await request(app)
      .put(`/tasks/${createRes.body.id}`)
      .send({ dueDate: "invalid-date" });

    expect(res.statusCode).toBe(400);
  });

  //  DELETE
  test("DELETE /tasks/:id should delete task", async () => {
    const createRes = await request(app)
      .post("/tasks")
      .send({ title: "Delete Task" });

    const res = await request(app)
      .delete(`/tasks/${createRes.body.id}`);

    expect(res.statusCode).toBe(204);
  });

  //  DELETE not found
  test("DELETE /tasks/:id should return 404", async () => {
    const res = await request(app).delete("/tasks/invalid-id");
    expect(res.statusCode).toBe(404);
  });

  //  COMPLETE
  test("PATCH /tasks/:id/complete should mark done", async () => {
    const createRes = await request(app)
      .post("/tasks")
      .send({ title: "Task", status: "todo" });

    const res = await request(app)
      .patch(`/tasks/${createRes.body.id}/complete`);

    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("done");
  });

  //  COMPLETE not found
  test("PATCH /tasks/:id/complete should return 404", async () => {
    const res = await request(app)
      .patch("/tasks/invalid-id/complete");

    expect(res.statusCode).toBe(404);
  });

  //  STATS
  test("GET /tasks/stats should return correct counts", async () => {
    await request(app).post("/tasks").send({ title: "T1", status: "todo" });
    await request(app).post("/tasks").send({ title: "T2", status: "done" });
    await request(app).post("/tasks").send({ title: "T3", status: "in_progress" });

    const res = await request(app).get("/tasks/stats");

    expect(res.body.todo).toBe(1);
    expect(res.body.done).toBe(1);
    expect(res.body.in_progress).toBe(1);
  });

  //  ASSIGN
  test("PATCH /tasks/:id/assign should assign user", async () => {
    const createRes = await request(app)
      .post("/tasks")
      .send({ title: "Task" });

    const res = await request(app)
      .patch(`/tasks/${createRes.body.id}/assign`)
      .send({ assignee: "John" });

    expect(res.body.assignee).toBe("John");
  });

  //  ASSIGN empty
  test("PATCH /tasks/:id/assign should fail for empty assignee", async () => {
    const createRes = await request(app)
      .post("/tasks")
      .send({ title: "Task" });

    const res = await request(app)
      .patch(`/tasks/${createRes.body.id}/assign`)
      .send({ assignee: "" });

    expect(res.statusCode).toBe(400);
  });

  //  ASSIGN not found
  test("PATCH /tasks/:id/assign should return 404", async () => {
    const res = await request(app)
      .patch(`/tasks/invalid-id/assign`)
      .send({ assignee: "John" });

    expect(res.statusCode).toBe(404);
  });

});
