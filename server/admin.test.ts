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

  return {
    user,
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: { clearCookie: () => {} } as TrpcContext["res"],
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

  return {
    user,
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: { clearCookie: () => {} } as TrpcContext["res"],
  };
}

describe("Admin Dashboard - Categories", () => {
  it("allows admins to view all categories", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const categories = await caller.categories.getAll();
    expect(Array.isArray(categories)).toBe(true);
  });

  it("restricts category management to admins only", async () => {
    const ctx = createUserContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.categories.create({ name: "Test", slug: "test", isActive: true, displayOrder: 0 })
    ).rejects.toThrow("Admin access required");
  });
});

describe("Admin Dashboard - Add-ons", () => {
  it("allows admins to view all add-ons", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const addOns = await caller.addOns.getAll();
    expect(Array.isArray(addOns)).toBe(true);
  });

  it("restricts add-on creation to admins", async () => {
    const ctx = createUserContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.addOns.create({ name: "Test Add-on", price: 1000, isActive: true })
    ).rejects.toThrow("Admin access required");
  });
});

describe("Admin Dashboard - Delivery Zones", () => {
  it("allows admins to view all delivery zones", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const zones = await caller.deliveryZones.getAll();
    expect(Array.isArray(zones)).toBe(true);
  });

  it("allows public to check delivery fees", async () => {
    const ctx = createUserContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.deliveryZones.getFee({ postcode: "SW1A 1AA" });
    expect(result).toHaveProperty("fee");
  });
});

describe("Admin Dashboard - Customers", () => {
  it("allows admins to view all customers", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const customers = await caller.customers.getAll();
    expect(Array.isArray(customers)).toBe(true);
  });

  it("restricts customer list to admins only", async () => {
    const ctx = createUserContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.customers.getAll()
    ).rejects.toThrow("Admin access required");
  });
});

describe("Admin Dashboard - Testimonials", () => {
  it("allows admins to view all testimonials", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const testimonials = await caller.testimonials.getAll();
    expect(Array.isArray(testimonials)).toBe(true);
  });

  it("allows public to view approved testimonials only", async () => {
    const ctx = createUserContext();
    const caller = appRouter.createCaller(ctx);

    const testimonials = await caller.testimonials.getApproved();
    expect(Array.isArray(testimonials)).toBe(true);
    
    // All returned testimonials should be approved
    testimonials.forEach(t => {
      expect(t.isApproved).toBe(true);
      expect(t.isVisible).toBe(true);
    });
  });
});

describe("Admin Dashboard - Gallery", () => {
  it("allows admins to view all gallery images", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const images = await caller.gallery.getAll();
    expect(Array.isArray(images)).toBe(true);
  });

  it("allows public to view visible images only", async () => {
    const ctx = createUserContext();
    const caller = appRouter.createCaller(ctx);

    const images = await caller.gallery.getVisible();
    expect(Array.isArray(images)).toBe(true);
    
    // All returned images should be visible
    images.forEach(img => {
      expect(img.isVisible).toBe(true);
    });
  });
});

describe("Admin Dashboard - Settings", () => {
  it("allows admins to view all settings", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const settings = await caller.settings.getAll();
    expect(Array.isArray(settings)).toBe(true);
  });

  it("restricts settings access to admins only", async () => {
    const ctx = createUserContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.settings.getAll()
    ).rejects.toThrow("Admin access required");
  });
});
