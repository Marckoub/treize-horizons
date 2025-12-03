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
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

function createPublicContext(): TrpcContext {
  return {
    user: undefined,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("AI Features", () => {
  describe("AI Chat", () => {
    it("should handle customer chat queries", async () => {
      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.ai.chat({
        message: "What bubble tents do you offer?",
        conversationHistory: [],
      });

      expect(result).toHaveProperty("message");
      expect(typeof result.message).toBe("string");
      expect(result.message.length).toBeGreaterThan(0);
    });

    it("should maintain conversation context", async () => {
      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.ai.chat({
        message: "What about pricing?",
        conversationHistory: [
          { role: "user", content: "Tell me about bubble tents" },
          { role: "assistant", content: "We offer premium transparent bubble tents..." },
        ],
      });

      expect(result).toHaveProperty("message");
      expect(result.message.length).toBeGreaterThan(0);
    });
  });

  describe("Product Recommendations", () => {
    it("should generate recommendations based on event type", async () => {
      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.ai.getRecommendations({
        eventType: "Wedding",
        guestCount: 50,
        budget: 2000,
      });

      expect(result).toHaveProperty("primaryProduct");
      expect(result).toHaveProperty("reasoning");
      expect(result).toHaveProperty("recommendedAddOns");
      expect(result).toHaveProperty("totalEstimate");
      expect(result).toHaveProperty("explanation");
      expect(Array.isArray(result.recommendedAddOns)).toBe(true);
      expect(typeof result.totalEstimate).toBe("number");
    });

    it("should work without optional parameters", async () => {
      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.ai.getRecommendations({
        eventType: "Corporate Event",
      });

      expect(result).toHaveProperty("primaryProduct");
      expect(result).toHaveProperty("recommendedAddOns");
    });
  });

  describe("Smart Pricing (Admin Only)", () => {
    it("should generate pricing suggestions for admins", async () => {
      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);

      const startDate = new Date();
      startDate.setDate(startDate.getDate() + 30); // 30 days from now
      const endDate = new Date(startDate);
      endDate.setDate(endDate.getDate() + 3); // 3-day booking

      const result = await caller.ai.getPricingSuggestion({
        productId: 1,
        startDate,
        endDate,
        eventType: "Wedding",
      });

      expect(result).toHaveProperty("suggestedPricePerDay");
      expect(result).toHaveProperty("totalPrice");
      expect(result).toHaveProperty("discount");
      expect(result).toHaveProperty("reasoning");
      expect(result).toHaveProperty("confidence");
      expect(typeof result.suggestedPricePerDay).toBe("number");
      expect(typeof result.totalPrice).toBe("number");
      expect(["high", "medium", "low"]).toContain(result.confidence);
    }, 10000); // Increase timeout for LLM API call

    it("should reject non-admin users", async () => {
      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);

      const startDate = new Date();
      const endDate = new Date();

      await expect(
        caller.ai.getPricingSuggestion({
          productId: 1,
          startDate,
          endDate,
        })
      ).rejects.toThrow();
    });
  });

  describe("Email Response Assistant (Admin Only)", () => {
    it.skip("should generate email responses for enquiries", async () => {
      // Skipped: Requires enquiry data in database
      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.ai.generateEmailResponse({
        enquiryId: 1,
      });

      expect(result).toHaveProperty("emailDraft");
      expect(typeof result.emailDraft).toBe("string");
      expect(result.emailDraft.length).toBeGreaterThan(0);
    });

    it("should reject non-admin users", async () => {
      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);

      await expect(
        caller.ai.generateEmailResponse({
          enquiryId: 1,
        })
      ).rejects.toThrow();
    });

    it("should handle non-existent enquiries", async () => {
      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);

      await expect(
        caller.ai.generateEmailResponse({
          enquiryId: 999999,
        })
      ).rejects.toThrow("Enquiry not found");
    });
  });
});
