const taskService = require("../src/services/taskService");

describe("Task Service", () => {
  beforeEach(() => {
    taskService._reset();
  });

  describe("create()", () => {
    test("should create a task with default values", () => {
      const task = taskService.create({
        title: "Learn Jest",
      });

      expect(task).toHaveProperty("id");
      expect(task.title).toBe("Learn Jest");
      expect(task.description).toBe("");
      expect(task.status).toBe("todo");
      expect(task.priority).toBe("medium");
      expect(task.dueDate).toBeNull();
      expect(task.completedAt).toBeNull();
      expect(task).toHaveProperty("createdAt");
    });

    test("should create a task with custom values", () => {
      const dueDate = "2030-12-31T00:00:00.000Z";

      const task = taskService.create({
        title: "Assignment",
        description: "Finish internship assignment",
        status: "in_progress",
        priority: "high",
        dueDate,
      });

      expect(task.title).toBe("Assignment");
      expect(task.description).toBe("Finish internship assignment");
      expect(task.status).toBe("in_progress");
      expect(task.priority).toBe("high");
      expect(task.dueDate).toBe(dueDate);
    });
  });

  describe("getAll()", () => {
    test("should return empty array initially", () => {
      expect(taskService.getAll()).toEqual([]);
    });

    test("should return all created tasks", () => {
      taskService.create({ title: "Task 1" });
      taskService.create({ title: "Task 2" });

      const tasks = taskService.getAll();

      expect(tasks).toHaveLength(2);
      expect(tasks[0].title).toBe("Task 1");
      expect(tasks[1].title).toBe("Task 2");
    });
  });

  describe("findById()", () => {
    test("should find task by id", () => {
      const task = taskService.create({
        title: "Find Me",
      });

      const found = taskService.findById(task.id);

      expect(found).toEqual(task);
    });

    test("should return undefined for invalid id", () => {
      const found = taskService.findById("invalid-id");

      expect(found).toBeUndefined();
    });
  });

  describe("getByStatus()", () => {
    test("should return only matching status", () => {
      taskService.create({
        title: "Todo",
        status: "todo",
      });

      taskService.create({
        title: "Done",
        status: "done",
      });

      const result = taskService.getByStatus("todo");

      expect(result).toHaveLength(1);
      expect(result[0].status).toBe("todo");
    });

    test("should return empty array if no task matches", () => {
      const result = taskService.getByStatus("done");

      expect(result).toEqual([]);
    });
  });

describe("getPaginated()", () => {
  test("should return first page correctly", () => {
    for (let i = 1; i <= 15; i++) {
      taskService.create({
        title: `Task ${i}`,
      });
    }

    const page1 = taskService.getPaginated(1, 10);

    expect(page1).toHaveLength(10);
    expect(page1[0].title).toBe("Task 1");
    expect(page1[9].title).toBe("Task 10");
  });

  test("should return second page correctly", () => {
    for (let i = 1; i <= 15; i++) {
      taskService.create({
        title: `Task ${i}`,
      });
    }

    const page2 = taskService.getPaginated(2, 10);

    expect(page2).toHaveLength(5);
    expect(page2[0].title).toBe("Task 11");
  });
});

  describe("update()", () => {
    test("should update existing task", () => {
      const task = taskService.create({
        title: "Old",
      });

      const updated = taskService.update(task.id, {
        title: "New",
        priority: "high",
      });

      expect(updated.title).toBe("New");
      expect(updated.priority).toBe("high");
    });

    test("should return null for invalid id", () => {
      const updated = taskService.update("wrong-id", {
        title: "Nothing",
      });

      expect(updated).toBeNull();
    });
  });

  describe("remove()", () => {
    test("should delete existing task", () => {
      const task = taskService.create({
        title: "Delete Me",
      });

      const deleted = taskService.remove(task.id);

      expect(deleted).toBe(true);
      expect(taskService.getAll()).toHaveLength(0);
    });

    test("should return false for invalid id", () => {
      const deleted = taskService.remove("wrong-id");

      expect(deleted).toBe(false);
    });
  });

  describe("completeTask()", () => {
    test("should mark task as completed", () => {
      const task = taskService.create({
        title: "Complete Me",
        priority: "high",
      });

      const completed = taskService.completeTask(task.id);

      expect(completed.status).toBe("done");
      expect(completed.completedAt).not.toBeNull();
    });

    test("should return null for invalid id", () => {
      const completed = taskService.completeTask("invalid");

      expect(completed).toBeNull();
    });
  });

  describe("getStats()", () => {
    test("should return correct statistics", () => {
      taskService.create({
        title: "Todo",
        status: "todo",
      });

      taskService.create({
        title: "Doing",
        status: "in_progress",
      });

      taskService.create({
        title: "Done",
        status: "done",
      });

      const stats = taskService.getStats();

      expect(stats.todo).toBe(1);
      expect(stats.in_progress).toBe(1);
      expect(stats.done).toBe(1);
      expect(stats).toHaveProperty("overdue");
    });

    test("should count overdue tasks", () => {
      taskService.create({
        title: "Late Task",
        dueDate: "2020-01-01T00:00:00.000Z",
      });

      const stats = taskService.getStats();

      expect(stats.overdue).toBe(1);
    });
  });
});
describe("assignTask()", () => {
  test("should assign task", () => {
    const task = taskService.create({
      title: "Testing",
    });

    const updated = taskService.assignTask(
      task.id,
      "Sourabh"
    );

    expect(updated.assignee).toBe("Sourabh");
  });

  test("should return null for invalid task", () => {
    const result = taskService.assignTask(
      "wrong-id",
      "Sourabh"
    );

    expect(result).toBeNull();
  });
});