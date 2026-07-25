const request = require("supertest");
const app = require("../src/app");
const taskService = require("../src/services/taskService");

describe("Task API Routes", () => {
  beforeEach(() => {
    taskService._reset();
  });

  describe("POST /tasks", () => {
    test("should create a task", async () => {
      const res = await request(app)
        .post("/tasks")
        .send({
          title: "Learn Testing",
        });

      expect(res.statusCode).toBe(201);
      expect(res.body.title).toBe("Learn Testing");
      expect(res.body.status).toBe("todo");
      expect(res.body.priority).toBe("medium");
    });

    test("should return 400 when title is missing", async () => {
      const res = await request(app)
        .post("/tasks")
        .send({
          priority: "high",
        });

      expect(res.statusCode).toBe(400);
      expect(res.body).toHaveProperty("error");
    });

    test("should reject invalid priority", async () => {
      const res = await request(app)
        .post("/tasks")
        .send({
          title: "Task",
          priority: "urgent",
        });

      expect(res.statusCode).toBe(400);
    });

    test("should reject invalid status", async () => {
      const res = await request(app)
        .post("/tasks")
        .send({
          title: "Task",
          status: "completed",
        });

      expect(res.statusCode).toBe(400);
    });
  });

  describe("GET /tasks", () => {
    test("should return empty array initially", async () => {
      const res = await request(app).get("/tasks");

      expect(res.statusCode).toBe(200);
      expect(res.body).toEqual([]);
    });

    test("should return all tasks", async () => {
      taskService.create({ title: "Task 1" });
      taskService.create({ title: "Task 2" });

      const res = await request(app).get("/tasks");

      expect(res.statusCode).toBe(200);
      expect(res.body.length).toBe(2);
    });

    test("should filter by status", async () => {
      taskService.create({
        title: "Todo",
        status: "todo",
      });

      taskService.create({
        title: "Done",
        status: "done",
      });

      const res = await request(app).get("/tasks?status=todo");

      expect(res.statusCode).toBe(200);
      expect(res.body.length).toBe(1);
      expect(res.body[0].status).toBe("todo");
    });

    test("should support pagination", async () => {
      for (let i = 1; i <= 15; i++) {
        taskService.create({
          title: `Task ${i}`,
        });
      }

      const res = await request(app).get("/tasks?page=1&limit=10");

      expect(res.statusCode).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
      expect(res.body.length).toBeLessThanOrEqual(10);
    });
  });

  describe("PUT /tasks/:id", () => {
    test("should update a task", async () => {
      const task = taskService.create({
        title: "Old Title",
      });

      const res = await request(app)
        .put(`/tasks/${task.id}`)
        .send({
          title: "New Title",
          priority: "high",
        });

      expect(res.statusCode).toBe(200);
      expect(res.body.title).toBe("New Title");
      expect(res.body.priority).toBe("high");
    });

    test("should return 404 for invalid id", async () => {
      const res = await request(app)
        .put("/tasks/invalid-id")
        .send({
          title: "Test",
        });

      expect(res.statusCode).toBe(404);
    });

    test("should reject invalid priority", async () => {
      const task = taskService.create({
        title: "Task",
      });

      const res = await request(app)
        .put(`/tasks/${task.id}`)
        .send({
          priority: "invalid",
        });

      expect(res.statusCode).toBe(400);
    });
  });

  describe("DELETE /tasks/:id", () => {
    test("should delete existing task", async () => {
      const task = taskService.create({
        title: "Delete Me",
      });

      const res = await request(app).delete(`/tasks/${task.id}`);

      expect(res.statusCode).toBe(204);
    });

    test("should return 404 when task does not exist", async () => {
      const res = await request(app).delete("/tasks/random");

      expect(res.statusCode).toBe(404);
    });
  });

  describe("PATCH /tasks/:id/complete", () => {
    test("should mark task as complete", async () => {
      const task = taskService.create({
        title: "Complete Me",
      });

      const res = await request(app).patch(`/tasks/${task.id}/complete`);

      expect(res.statusCode).toBe(200);
      expect(res.body.status).toBe("done");
      expect(res.body.completedAt).not.toBeNull();
    });

    test("should return 404 when task is missing", async () => {
      const res = await request(app).patch("/tasks/random/complete");

      expect(res.statusCode).toBe(404);
    });
  });

  describe("GET /tasks/stats", () => {
    test("should return task statistics", async () => {
      taskService.create({
        title: "Todo",
        status: "todo",
      });

      taskService.create({
        title: "Done",
        status: "done",
      });

      const res = await request(app).get("/tasks/stats");

      expect(res.statusCode).toBe(200);
      expect(res.body.todo).toBe(1);
      expect(res.body.done).toBe(1);
      expect(res.body).toHaveProperty("overdue");
    });
  });
});

describe("PATCH /tasks/:id/assign", () => {
  test("should assign task successfully", async () => {
    const task = taskService.create({
      title: "Assignment",
    });

    const res = await request(app)
      .patch(`/tasks/${task.id}/assign`)
      .send({
        assignee: "Sourabh",
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.assignee).toBe("Sourabh");
  });

  test("should return 404 for invalid id", async () => {
    const res = await request(app)
      .patch("/tasks/invalid/assign")
      .send({
        assignee: "Sourabh",
      });

    expect(res.statusCode).toBe(404);
  });

  test("should reject empty assignee", async () => {
    const task = taskService.create({
      title: "Assignment",
    });

    const res = await request(app)
      .patch(`/tasks/${task.id}/assign`)
      .send({
        assignee: "",
      });

    expect(res.statusCode).toBe(400);
  });

  test("should reject missing assignee", async () => {
    const task = taskService.create({
      title: "Assignment",
    });

    const res = await request(app)
      .patch(`/tasks/${task.id}/assign`)
      .send({});

    expect(res.statusCode).toBe(400);
  });
});