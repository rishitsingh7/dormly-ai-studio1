import { describe, expect, it } from "vitest";
import {
  createDemoAuth,
  demoAccessDestination,
  demoDestination,
  validateDemoCredentials,
} from "./demo-auth";

describe("DORMLY public demo login", () => {
  it("accepts the specified student credentials and routes to the student destination", () => {
    const session = validateDemoCredentials("student", "student@dormly.com", "student123");
    expect(session).toEqual({ role: "student", email: "student@dormly.com" });
    expect(demoDestination(session?.role ?? "admin")).toBe("/student-dashboard");
  });
  it("accepts the specified admin credentials and routes to the admin destination", () => {
    const session = validateDemoCredentials("admin", "admin@dormly.com", "admin123");
    expect(session).toEqual({ role: "admin", email: "admin@dormly.com" });
    expect(demoDestination(session?.role ?? "student")).toBe("/admin-dashboard");
  });
  it("rejects an invalid password without granting a demo session", () => {
    const auth = createDemoAuth();
    expect(auth.login("student", "student@dormly.com", "incorrect")).toBeNull();
    expect(auth.getSession()).toBeNull();
  });
  it("does not grant admin access to student credentials when admin is selected", () => {
    expect(validateDemoCredentials("admin", "student@dormly.com", "student123")).toBeNull();
  });
  it("does not grant student access to admin credentials when student is selected", () => {
    expect(validateDemoCredentials("student", "admin@dormly.com", "admin123")).toBeNull();
  });
  it("keeps a student in their own destination when they request the admin destination", () => {
    expect(demoAccessDestination({ role: "student", email: "student@dormly.com" }, "admin")).toBe(
      "/student-dashboard",
    );
  });
  it("keeps an admin in their own destination when they request the student destination", () => {
    expect(demoAccessDestination({ role: "admin", email: "admin@dormly.com" }, "student")).toBe(
      "/admin-dashboard",
    );
  });
  it("requires login before either destination can open", () => {
    expect(demoAccessDestination(null, "student")).toBe("/login");
    expect(demoAccessDestination(null, "admin")).toBe("/login");
  });
  it("clears the demo session on logout and requires login again", () => {
    const auth = createDemoAuth();
    auth.login("student", "student@dormly.com", "student123");
    expect(auth.getSession()?.role).toBe("student");
    auth.logout();
    expect(auth.getSession()).toBeNull();
    expect(demoAccessDestination(auth.getSession(), "student")).toBe("/login");
  });
  it("does not share demo sessions between router instances", () => {
    const first = createDemoAuth();
    const second = createDemoAuth();
    first.login("admin", "admin@dormly.com", "admin123");
    expect(second.getSession()).toBeNull();
  });
});
