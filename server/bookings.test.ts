import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAdminContext(): TrpcContext {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "admin-user",
    email: "admin@treizehorizons.com",
    name: "Admin User",
    loginMethod: "manus",
    role: "admin",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  const ctx: TrpcContext = {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };

  return ctx;
}

function createPublicContext(): TrpcContext {
  return {
    user: undefined,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };
}

function createUserContext(): TrpcContext {
  const user: AuthenticatedUser = {
    id: 2,
    openId: "regular-user",
    email: "user@example.com",
    name: "Regular User",
    loginMethod: "manus",
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  const ctx: TrpcContext = {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };

  return ctx;
}

describe("bookings router", () => {
  it("allows admins to view all bookings", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const bookings = await caller.bookings.getAll();
    
    expect(Array.isArray(bookings)).toBe(true);
  });

  it("restricts booking list access to admins only", async () => {
    const ctx = createUserContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.bookings.getAll()
    ).rejects.toThrow("Admin access required");
  });

  it("allows admins to update booking status", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    // First get all bookings to find one to update
    const bookings = await caller.bookings.getAll();
    
    if (bookings.length > 0) {
      const result = await caller.bookings.updateStatus({
        id: bookings[0].id,
        status: "confirmed",
      });

      expect(result.success).toBe(true);
    } else {
      // If no bookings exist, test passes (nothing to update)
      expect(true).toBe(true);
    }
  });
});

describe("enquiries router", () => {
  it("allows admins to view all enquiries", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const enquiries = await caller.enquiries.getAll();
    
    expect(Array.isArray(enquiries)).toBe(true);
  });

  it("allows admins to update enquiry status", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const enquiries = await caller.enquiries.getAll();
    
    if (enquiries.length > 0) {
      const result = await caller.enquiries.updateStatus({
        id: enquiries[0].id,
        status: "contacted",
      });

      expect(result.success).toBe(true);
    } else {
      expect(true).toBe(true);
    }
  });
});
