import { formatDate, isOverdue } from "../utils.js";

describe("formatDate", () => {
  it("shows the same day that was picked (no timezone shift)", () => {
    expect(formatDate("2026-12-05T00:00:00.000Z")).toContain("5");
    expect(formatDate("2026-12-05T00:00:00.000Z")).toContain("2026");
  });

  it("returns 'No due date' when there is no date", () => {
    expect(formatDate(null)).toBe("No due date");
  });
});

describe("isOverdue", () => {
  it("is true for a pending task with a past due date", () => {
    expect(isOverdue({ status: "pending", dueDate: "2020-01-01T00:00:00.000Z" })).toBe(true);
  });

  it("is false for a completed task", () => {
    expect(isOverdue({ status: "completed", dueDate: "2020-01-01T00:00:00.000Z" })).toBe(false);
  });

  it("is false when there is no due date", () => {
    expect(isOverdue({ status: "pending" })).toBe(false);
  });
});
