import { describe, expect, it, vi } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock database functions
vi.mock("./db", () => ({
  getProfile: vi.fn(() => Promise.resolve({
    id: 1,
    name: "Ali Husnain",
    title: "Full-Stack Developer",
  })),
  updateProfile: vi.fn(() => Promise.resolve()),
  getProjects: vi.fn(() => Promise.resolve([
    {
      id: 1,
      title: "E-Commerce Platform",
      category: "Full-Stack",
    },
  ])),
  getProjectById: vi.fn(() => Promise.resolve({
    id: 1,
    title: "Test Project",
  })),
  createProject: vi.fn(() => Promise.resolve({ insertId: 1 })),
  updateProject: vi.fn(() => Promise.resolve()),
  deleteProject: vi.fn(() => Promise.resolve()),
  getSkills: vi.fn(() => Promise.resolve([
    {
      id: 1,
      name: "React",
      category: "Frontend",
      proficiency: 95,
    },
  ])),
  getSkillsByCategory: vi.fn(() => Promise.resolve([
    {
      id: 1,
      name: "React",
      category: "Frontend",
    },
  ])),
  createSkill: vi.fn(() => Promise.resolve({ insertId: 1 })),
  updateSkill: vi.fn(() => Promise.resolve()),
  deleteSkill: vi.fn(() => Promise.resolve()),
  createContactMessage: vi.fn(() => Promise.resolve({ insertId: 1 })),
  getContactMessages: vi.fn(() => Promise.resolve([
    {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      message: "Great portfolio!",
    },
  ])),
  markContactMessageAsRead: vi.fn(() => Promise.resolve()),
}));

// Mock notification function
vi.mock("./_core/notification", () => ({
  notifyOwner: vi.fn(() => Promise.resolve(true)),
}));

function createMockContext(isAuthenticated = true): TrpcContext {
  return {
    user: isAuthenticated ? {
      id: 1,
      openId: "test-user",
      email: "test@example.com",
      name: "Test User",
      loginMethod: "manus",
      role: "admin",
      createdAt: new Date(),
      updatedAt: new Date(),
      lastSignedIn: new Date(),
    } : null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("Portfolio Router", () => {
  it("should return profile data", async () => {
    const caller = appRouter.createCaller(createMockContext(false));
    const result = await caller.portfolio.profile.get();
    expect(result).toBeDefined();
    expect(result?.name).toBe("Ali Husnain");
  });

  it("should return projects list", async () => {
    const caller = appRouter.createCaller(createMockContext(false));
    const result = await caller.portfolio.projects.list();
    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBeGreaterThan(0);
  });

  it("should return skills list", async () => {
    const caller = appRouter.createCaller(createMockContext(false));
    const result = await caller.portfolio.skills.list();
    expect(Array.isArray(result)).toBe(true);
    expect(result[0]?.name).toBe("React");
  });

  it("should submit contact message", async () => {
    const caller = appRouter.createCaller(createMockContext(false));
    const result = await caller.portfolio.contact.submit({
      name: "John Doe",
      email: "john@example.com",
      message: "This is a test message with enough content",
    });
    expect(result).toEqual({ success: true });
  });
});
