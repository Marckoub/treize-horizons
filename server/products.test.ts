import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createTestContext(isAdmin = false): TrpcContext {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "test-user",
    email: "test@example.com",
    name: "Test User",
    loginMethod: "manus",
    role: isAdmin ? "admin" : "user",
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

describe("products router", () => {
  it("allows public access to active products", async () => {
    const ctx = createTestContext(false);
    const caller = appRouter.createCaller(ctx);

    const products = await caller.products.getActive();
    
    expect(Array.isArray(products)).toBe(true);
    // Should return products if database is seeded
  });

  it("allows searching products", async () => {
    const ctx = createTestContext(false);
    const caller = appRouter.createCaller(ctx);

    const results = await caller.products.search({ query: "bubble" });
    
    expect(Array.isArray(results)).toBe(true);
  });

  it("restricts product creation to admins", async () => {
    const ctx = createTestContext(false);
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.products.create({
        categoryId: 1,
        name: "Test Product",
        slug: "test-product",
        basePrice: 10000,
      })
    ).rejects.toThrow("Admin access required");
  });

  it("allows admins to create products", async () => {
    const ctx = createTestContext(true);
    const caller = appRouter.createCaller(ctx);

    const result = await caller.products.create({
      categoryId: 1,
      name: "Test Product",
      slug: "test-product-" + Date.now(),
      basePrice: 10000,
    });

    expect(result.success).toBe(true);
  });
});
