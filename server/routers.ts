import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { aiRouter } from "./routers/ai";
import { getDb } from "./db";
import * as db from "./db";
import * as schema from "../drizzle/schema";
import { eq, and, desc } from "drizzle-orm";

// Admin-only procedure
const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== 'admin') {
    throw new TRPCError({ code: 'FORBIDDEN', message: 'Admin access required' });
  }
  return next({ ctx });
});

export const appRouter = router({
  system: systemRouter,
  ai: aiRouter,
  
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  // Categories
  categories: router({
    getAll: publicProcedure.query(async () => {
      return await db.getAllCategories();
    }),
    getActive: publicProcedure.query(async () => {
      return await db.getActiveCategories();
    }),
    getBySlug: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(async ({ input }) => {
        return await db.getCategoryBySlug(input.slug);
      }),
    create: adminProcedure
      .input(z.object({
        name: z.string(),
        slug: z.string(),
        description: z.string().optional(),
        image: z.string().optional(),
        displayOrder: z.number().default(0),
      }))
      .mutation(async ({ input }) => {
        const database = await getDb();
        if (!database) throw new TRPCError({ code: 'INTERNAL_SERVER_ERROR' });
        await database.insert(schema.categories).values(input);
        return { success: true };
      }),
    update: adminProcedure
      .input(z.object({
        id: z.number(),
        name: z.string().optional(),
        description: z.string().optional(),
        image: z.string().optional(),
        isActive: z.boolean().optional(),
        displayOrder: z.number().optional(),
      }))
      .mutation(async ({ input }) => {
        const database = await getDb();
        if (!database) throw new TRPCError({ code: 'INTERNAL_SERVER_ERROR' });
        const { id, ...data } = input;
        await database.update(schema.categories).set(data).where(eq(schema.categories.id, id));
        return { success: true };
      }),
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const database = await getDb();
        if (!database) throw new TRPCError({ code: 'INTERNAL_SERVER_ERROR' });
        await database.delete(schema.categories).where(eq(schema.categories.id, input.id));
        return { success: true };
      }),
  }),

  // Products
  products: router({
    getAll: publicProcedure.query(async () => {
      return await db.getAllProducts();
    }),
    getActive: publicProcedure.query(async () => {
      return await db.getActiveProducts();
    }),
    getByCategory: publicProcedure
      .input(z.object({ categoryId: z.number() }))
      .query(async ({ input }) => {
        return await db.getProductsByCategory(input.categoryId);
      }),
    getBySlug: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(async ({ input }) => {
        return await db.getProductBySlug(input.slug);
      }),
    search: publicProcedure
      .input(z.object({ query: z.string() }))
      .query(async ({ input }) => {
        return await db.searchProducts(input.query);
      }),
    create: adminProcedure
      .input(z.object({
        categoryId: z.number(),
        name: z.string(),
        slug: z.string(),
        description: z.string().optional(),
        specifications: z.string().optional(),
        basePrice: z.number(),
        images: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const database = await getDb();
        if (!database) throw new TRPCError({ code: 'INTERNAL_SERVER_ERROR' });
        await database.insert(schema.products).values(input);
        return { success: true };
      }),
    update: adminProcedure
      .input(z.object({
        id: z.number(),
        name: z.string().optional(),
        description: z.string().optional(),
        specifications: z.string().optional(),
        basePrice: z.number().optional(),
        images: z.string().optional(),
        isActive: z.boolean().optional(),
      }))
      .mutation(async ({ input }) => {
        const database = await getDb();
        if (!database) throw new TRPCError({ code: 'INTERNAL_SERVER_ERROR' });
        const { id, ...data } = input;
        await database.update(schema.products).set(data).where(eq(schema.products.id, id));
        return { success: true };
      }),
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const database = await getDb();
        if (!database) throw new TRPCError({ code: 'INTERNAL_SERVER_ERROR' });
        await database.delete(schema.products).where(eq(schema.products.id, input.id));
        return { success: true };
      }),
  }),

  // Add-ons
  addOns: router({
    getAll: publicProcedure.query(async () => {
      return await db.getAllAddOns();
    }),
    getActive: publicProcedure.query(async () => {
      return await db.getActiveAddOns();
    }),
    create: adminProcedure
      .input(z.object({
        name: z.string(),
        description: z.string().optional(),
        price: z.number(),
      }))
      .mutation(async ({ input }) => {
        const database = await getDb();
        if (!database) throw new TRPCError({ code: 'INTERNAL_SERVER_ERROR' });
        await database.insert(schema.addOns).values(input);
        return { success: true };
      }),
    update: adminProcedure
      .input(z.object({
        id: z.number(),
        name: z.string().optional(),
        description: z.string().optional(),
        price: z.number().optional(),
        isActive: z.boolean().optional(),
      }))
      .mutation(async ({ input }) => {
        const database = await getDb();
        if (!database) throw new TRPCError({ code: 'INTERNAL_SERVER_ERROR' });
        const { id, ...data } = input;
        await database.update(schema.addOns).set(data).where(eq(schema.addOns.id, id));
        return { success: true };
      }),
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const database = await getDb();
        if (!database) throw new TRPCError({ code: 'INTERNAL_SERVER_ERROR' });
        await database.delete(schema.addOns).where(eq(schema.addOns.id, input.id));
        return { success: true };
      }),
  }),

  // Bookings
  bookings: router({
    getAll: adminProcedure.query(async () => {
      return await db.getAllBookings();
    }),
    
    getUnavailableDates: publicProcedure
      .input(z.object({ productId: z.number() }))
      .query(async ({ input }) => {
        const allBookings = await db.getAllBookings();
        // Return bookings for this product that are confirmed or paid
        return allBookings
          .filter(b => 
            b.productId === input.productId && 
            (b.status === 'confirmed' || b.status === 'paid' || b.status === 'completed')
          )
          .map(b => ({
            startDate: b.startDate,
            endDate: b.endDate,
          }));
      }),
    getById: adminProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return await db.getBookingById(input.id);
      }),
    checkAvailability: publicProcedure
      .input(z.object({
        productId: z.number(),
        startDate: z.date(),
        endDate: z.date(),
      }))
      .query(async ({ input }) => {
        const conflicting = await db.getBookingsByDateRange(
          input.productId,
          input.startDate,
          input.endDate
        );
        return { available: conflicting.length === 0, conflictingBookings: conflicting };
      }),
    create: publicProcedure
      .input(z.object({
        customerName: z.string(),
        customerEmail: z.string().email(),
        customerPhone: z.string(),
        productId: z.number(),
        startDate: z.date(),
        endDate: z.date(),
        deliveryZoneId: z.number(),
        addOnIds: z.array(z.number()).optional(),
        eventType: z.string().optional(),
        guestCount: z.number().optional(),
        specialRequests: z.string().optional(),
        totalPrice: z.number(),
      }))
      .mutation(async ({ input }) => {
        const database = await getDb();
        if (!database) throw new TRPCError({ code: 'INTERNAL_SERVER_ERROR' });

        // Check availability
        const conflicting = await db.getBookingsByDateRange(
          input.productId,
          input.startDate,
          input.endDate
        );
        if (conflicting.length > 0) {
          throw new TRPCError({ 
            code: 'BAD_REQUEST', 
            message: 'Product not available for selected dates' 
          });
        }

        // Get or create customer
        let customer = await db.getCustomerByEmail(input.customerEmail);
        if (!customer) {
          const [result] = await database.insert(schema.customers).values({
            name: input.customerName,
            email: input.customerEmail,
            phone: input.customerPhone,
          });
          customer = { id: Number(result.insertId), name: input.customerName, email: input.customerEmail, phone: input.customerPhone, createdAt: new Date(), updatedAt: new Date() };
        }

        // Get delivery zone info
        const deliveryZone = await db.getDeliveryZoneById(input.deliveryZoneId);
        if (!deliveryZone) {
          throw new TRPCError({ code: 'BAD_REQUEST', message: 'Invalid delivery zone' });
        }

        // Create booking
        const [bookingResult] = await database.insert(schema.bookings).values({
          customerId: customer.id,
          productId: input.productId,
          startDate: input.startDate,
          endDate: input.endDate,
          eventType: input.eventType || 'other',
          eventAddress: deliveryZone.name,
          postcode: '',
          subtotal: input.totalPrice - deliveryZone.deliveryFee,
          deliveryFee: deliveryZone.deliveryFee,
          totalAmount: input.totalPrice,
          notes: input.specialRequests || '',
          status: 'enquiry',
        });

        const bookingId = Number(bookingResult.insertId);

        // Add booking add-ons
        if (input.addOnIds && input.addOnIds.length > 0) {
          const addOnsList = await db.getActiveAddOns();
          for (const addOnId of input.addOnIds) {
            const addOn = addOnsList.find((a) => a.id === addOnId);
            if (addOn) {
              await database.insert(schema.bookingAddOns).values({
                bookingId,
                addOnId: addOn.id,
                quantity: 1,
                price: addOn.price,
              });
            }
          }
        }

        return { success: true, bookingId };
      }),
    updateStatus: adminProcedure
      .input(z.object({
        id: z.number(),
        status: z.enum(['enquiry', 'confirmed', 'paid', 'completed', 'cancelled']),
      }))
      .mutation(async ({ input }) => {
        const database = await getDb();
        if (!database) throw new TRPCError({ code: 'INTERNAL_SERVER_ERROR' });
        await database.update(schema.bookings).set({ status: input.status }).where(eq(schema.bookings.id, input.id));
        return { success: true };
      }),
  }),

  // Customers
  customers: router({
    getAll: adminProcedure.query(async () => {
      return await db.getAllCustomers();
    }),
  }),

  // Delivery Zones
  deliveryZones: router({
    getAll: publicProcedure.query(async () => {
      return await db.getAllDeliveryZones();
    }),
    getActive: publicProcedure.query(async () => {
      return await db.getActiveDeliveryZones();
    }),
    getFee: publicProcedure
      .input(z.object({ postcode: z.string() }))
      .query(async ({ input }) => {
        const fee = await db.getDeliveryFeeByPostcode(input.postcode);
        return { fee };
      }),
    create: adminProcedure
      .input(z.object({
        name: z.string(),
        postcodePrefix: z.string(),
        deliveryFee: z.number(),
        isActive: z.boolean(),
      }))
      .mutation(async ({ input }) => {
        await db.createDeliveryZone(input);
        return { success: true };
      }),
    update: adminProcedure
      .input(z.object({
        id: z.number(),
        name: z.string().optional(),
        postcodePrefix: z.string().optional(),
        deliveryFee: z.number().optional(),
        isActive: z.boolean().optional(),
      }))
      .mutation(async ({ input }) => {
        await db.updateDeliveryZone(input);
        return { success: true };
      }),
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await db.deleteDeliveryZone(input.id);
        return { success: true };
      }),
  }),

  // Enquiries
  enquiries: router({
    getAll: adminProcedure.query(async () => {
      return await db.getAllEnquiries();
    }),
    create: publicProcedure
      .input(z.object({
        name: z.string(),
        email: z.string().email(),
        phone: z.string().optional(),
        eventType: z.string().optional(),
        message: z.string(),
      }))
      .mutation(async ({ input }) => {
        const database = await getDb();
        if (!database) throw new TRPCError({ code: 'INTERNAL_SERVER_ERROR' });
        await database.insert(schema.enquiries).values(input);
        return { success: true };
      }),
    updateStatus: adminProcedure
      .input(z.object({
        id: z.number(),
        status: z.enum(['new', 'contacted', 'converted', 'closed']),
      }))
      .mutation(async ({ input }) => {
        const database = await getDb();
        if (!database) throw new TRPCError({ code: 'INTERNAL_SERVER_ERROR' });
        await database.update(schema.enquiries).set({ status: input.status }).where(eq(schema.enquiries.id, input.id));
        return { success: true };
      }),
  }),

  // Testimonials
  testimonials: router({
    getApproved: publicProcedure.query(async () => {
      return await db.getApprovedTestimonials();
    }),
    getAll: adminProcedure.query(async () => {
      return await db.getAllTestimonials();
    }),
    approve: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const database = await getDb();
        if (!database) throw new TRPCError({ code: 'INTERNAL_SERVER_ERROR' });
        await database.update(schema.testimonials).set({ isApproved: true }).where(eq(schema.testimonials.id, input.id));
        return { success: true };
      }),
    update: adminProcedure
      .input(z.object({
        id: z.number(),
        isApproved: z.boolean().optional(),
        isVisible: z.boolean().optional(),
      }))
      .mutation(async ({ input }) => {
        await db.updateTestimonial(input);
        return { success: true };
      }),
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await db.deleteTestimonial(input.id);
        return { success: true };
      }),
  }),

  // Gallery
  gallery: router({
    getVisible: publicProcedure.query(async () => {
      return await db.getVisibleGalleryImages();
    }),
    getAll: adminProcedure.query(async () => {
      return await db.getAllGalleryImages();
    }),
    create: adminProcedure
      .input(z.object({
        imageUrl: z.string(),
        title: z.string().optional(),
        description: z.string().optional(),
        isVisible: z.boolean(),
      }))
      .mutation(async ({ input }) => {
        await db.createGalleryImage(input);
        return { success: true };
      }),
    update: adminProcedure
      .input(z.object({
        id: z.number(),
        isVisible: z.boolean().optional(),
      }))
      .mutation(async ({ input }) => {
        await db.updateGalleryImage(input);
        return { success: true };
      }),
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await db.deleteGalleryImage(input.id);
        return { success: true };
      }),
  }),

  // Settings
  settings: router({
    getAll: adminProcedure.query(async () => {
      return await db.getAllSettings();
    }),
    get: publicProcedure
      .input(z.object({ key: z.string() }))
      .query(async ({ input }) => {
        return await db.getSetting(input.key);
      }),
    update: adminProcedure
      .input(z.object({
        key: z.string(),
        value: z.string(),
      }))
      .mutation(async ({ input }) => {
        const database = await getDb();
        if (!database) throw new TRPCError({ code: 'INTERNAL_SERVER_ERROR' });
        await database.insert(schema.siteSettings).values({
          settingKey: input.key,
          settingValue: input.value,
        }).onDuplicateKeyUpdate({ set: { settingValue: input.value } });
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
