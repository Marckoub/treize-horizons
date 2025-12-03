import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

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

describe("Booking Flow", () => {
  describe("Availability Checking", () => {
    it("should return unavailable dates for a product", async () => {
      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.bookings.getUnavailableDates({
        productId: 1,
      });

      expect(Array.isArray(result)).toBe(true);
      // Each item should have startDate and endDate
      result.forEach((booking) => {
        expect(booking).toHaveProperty("startDate");
        expect(booking).toHaveProperty("endDate");
      });
    });

    it("should check availability for date range", async () => {
      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);

      const startDate = new Date();
      startDate.setDate(startDate.getDate() + 60); // 60 days from now
      const endDate = new Date(startDate);
      endDate.setDate(endDate.getDate() + 3);

      const result = await caller.bookings.checkAvailability({
        productId: 1,
        startDate,
        endDate,
      });

      expect(result).toHaveProperty("available");
      expect(result).toHaveProperty("conflictingBookings");
      expect(typeof result.available).toBe("boolean");
      expect(Array.isArray(result.conflictingBookings)).toBe(true);
    });
  });

  describe("Booking Creation", () => {
    it("should create a booking with all details", async () => {
      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);

      const startDate = new Date();
      startDate.setDate(startDate.getDate() + 90); // 90 days from now
      const endDate = new Date(startDate);
      endDate.setDate(endDate.getDate() + 2);

      const result = await caller.bookings.create({
        customerName: "John Doe",
        customerEmail: "john.doe@example.com",
        customerPhone: "+44 7123 456789",
        productId: 1,
        startDate,
        endDate,
        deliveryZoneId: 1,
        addOnIds: [1],
        eventType: "wedding",
        guestCount: 100,
        specialRequests: "Please set up by 2 PM",
        totalPrice: 150000, // £1500
      });

      expect(result).toHaveProperty("success");
      expect(result.success).toBe(true);
      expect(result).toHaveProperty("bookingId");
      expect(typeof result.bookingId).toBe("number");
    });

    it("should create customer if they don't exist", async () => {
      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);

      const startDate = new Date();
      startDate.setDate(startDate.getDate() + 100);
      const endDate = new Date(startDate);
      endDate.setDate(endDate.getDate() + 1);

      const uniqueEmail = `new.customer.${Date.now()}@example.com`;

      const result = await caller.bookings.create({
        customerName: "New Customer",
        customerEmail: uniqueEmail,
        customerPhone: "+44 7999 888777",
        productId: 1,
        startDate,
        endDate,
        deliveryZoneId: 1,
        totalPrice: 100000,
      });

      expect(result.success).toBe(true);
      expect(result.bookingId).toBeGreaterThan(0);
    });

    it("should reject booking for unavailable dates", async () => {
      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);

      // Create first booking with unique dates
      const uniqueTime = Date.now();
      const startDate = new Date();
      startDate.setDate(startDate.getDate() + 200 + (uniqueTime % 100)); // Random offset
      const endDate = new Date(startDate);
      endDate.setDate(endDate.getDate() + 2);

      await caller.bookings.create({
        customerName: "First Customer",
        customerEmail: `first${uniqueTime}@example.com`,
        customerPhone: "+44 7111 222333",
        productId: 1,
        startDate,
        endDate,
        deliveryZoneId: 1,
        totalPrice: 100000,
      });

      // Try to book overlapping dates
      const overlappingStart = new Date(startDate);
      overlappingStart.setDate(overlappingStart.getDate() + 1);
      const overlappingEnd = new Date(overlappingStart);
      overlappingEnd.setDate(overlappingEnd.getDate() + 2);

      await expect(
        caller.bookings.create({
          customerName: "Second Customer",
          customerEmail: `second${uniqueTime}@example.com`,
          customerPhone: "+44 7444 555666",
          productId: 1,
          startDate: overlappingStart,
          endDate: overlappingEnd,
          deliveryZoneId: 1,
          totalPrice: 100000,
        })
      ).rejects.toThrow("Product not available for selected dates");
    });

    it("should reject booking with invalid delivery zone", async () => {
      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);

      const startDate = new Date();
      startDate.setDate(startDate.getDate() + 150);
      const endDate = new Date(startDate);
      endDate.setDate(endDate.getDate() + 1);

      await expect(
        caller.bookings.create({
          customerName: "Test Customer",
          customerEmail: "test@example.com",
          customerPhone: "+44 7777 888999",
          productId: 1,
          startDate,
          endDate,
          deliveryZoneId: 999999, // Invalid zone
          totalPrice: 100000,
        })
      ).rejects.toThrow("Invalid delivery zone");
    });
  });

  describe("Delivery Zones", () => {
    it("should get active delivery zones", async () => {
      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.deliveryZones.getActive();

      expect(Array.isArray(result)).toBe(true);
      if (result.length > 0) {
        expect(result[0]).toHaveProperty("id");
        expect(result[0]).toHaveProperty("name");
        expect(result[0]).toHaveProperty("deliveryFee");
        expect(result[0]).toHaveProperty("postcodePrefix");
        expect(result[0].isActive).toBe(true);
      }
    });
  });

  describe("Add-ons", () => {
    it("should get active add-ons", async () => {
      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.addOns.getActive();

      expect(Array.isArray(result)).toBe(true);
      if (result.length > 0) {
        expect(result[0]).toHaveProperty("id");
        expect(result[0]).toHaveProperty("name");
        expect(result[0]).toHaveProperty("price");
        expect(result[0]).toHaveProperty("description");
      }
    });
  });
});
