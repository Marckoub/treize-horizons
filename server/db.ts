import { eq, and, gte, lte, desc, asc, like, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { 
  InsertUser, users, categories, products, addOns, customers, bookings, 
  bookingAddOns, availabilityBlocks, deliveryZones, InsertDeliveryZone, enquiries, testimonials, 
  galleryImages, siteSettings 
} from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// Categories
export async function getAllCategories() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(categories).orderBy(asc(categories.displayOrder));
}

export async function getActiveCategories() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(categories)
    .where(eq(categories.isActive, true))
    .orderBy(asc(categories.displayOrder));
}

export async function getCategoryBySlug(slug: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(categories).where(eq(categories.slug, slug)).limit(1);
  return result[0];
}

// Products
export async function getAllProducts() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(products).orderBy(desc(products.createdAt));
}

export async function getActiveProducts() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(products)
    .where(eq(products.isActive, true))
    .orderBy(desc(products.createdAt));
}

export async function getProductsByCategory(categoryId: number) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(products)
    .where(and(eq(products.categoryId, categoryId), eq(products.isActive, true)))
    .orderBy(desc(products.createdAt));
}

export async function getProductBySlug(slug: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(products).where(eq(products.slug, slug)).limit(1);
  return result[0];
}

export async function searchProducts(query: string) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(products)
    .where(and(
      eq(products.isActive, true),
      sql`(${products.name} LIKE ${`%${query}%`} OR ${products.description} LIKE ${`%${query}%`})`
    ))
    .orderBy(desc(products.createdAt));
}

// Add-ons
export async function getAllAddOns() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(addOns).orderBy(asc(addOns.name));
}

export async function getActiveAddOns() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(addOns)
    .where(eq(addOns.isActive, true))
    .orderBy(asc(addOns.name));
}

// Bookings
export async function getAllBookings() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(bookings).orderBy(desc(bookings.createdAt));
}

export async function getBookingById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(bookings).where(eq(bookings.id, id)).limit(1);
  return result[0];
}

export async function getBookingsByDateRange(productId: number, startDate: Date, endDate: Date) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(bookings)
    .where(and(
      eq(bookings.productId, productId),
      gte(bookings.endDate, startDate),
      lte(bookings.startDate, endDate)
    ));
}

// Customers
export async function getAllCustomers() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(customers).orderBy(desc(customers.createdAt));
}

export async function getCustomerByEmail(email: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(customers).where(eq(customers.email, email)).limit(1);
  return result[0];
}

export async function getActiveDeliveryZones() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(deliveryZones).where(eq(deliveryZones.isActive, true));
}

export async function getAllDeliveryZones() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(deliveryZones);
}

export async function getDeliveryZoneById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(deliveryZones).where(eq(deliveryZones.id, id)).limit(1);
  return result[0];
}

export async function getDeliveryFeeByPostcode(postcode: string) {
  const db = await getDb();
  if (!db) return null;
  
  const normalizedPostcode = postcode.toUpperCase().replace(/\s/g, '');
  const zones = await db.select().from(deliveryZones).where(eq(deliveryZones.isActive, true));
  
  for (const zone of zones) {
    if (normalizedPostcode.startsWith(zone.postcodePrefix.toUpperCase())) {
      return zone.deliveryFee;
    }
  }
  
  return null;
}

export async function createDeliveryZone(data: InsertDeliveryZone) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(deliveryZones).values(data);
}

export async function updateDeliveryZone(data: { id: number; name?: string; postcodePrefix?: string; deliveryFee?: number; isActive?: boolean }) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { id, ...updates } = data;
  await db.update(deliveryZones).set(updates).where(eq(deliveryZones.id, id));
}

export async function deleteDeliveryZone(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(deliveryZones).where(eq(deliveryZones.id, id));
}

// Enquiries
export async function getAllEnquiries() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(enquiries).orderBy(desc(enquiries.createdAt));
}

// Testimonials
export async function getApprovedTestimonials() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(testimonials)
    .where(and(eq(testimonials.isApproved, true), eq(testimonials.isVisible, true)))
    .orderBy(desc(testimonials.createdAt));
}

export async function getAllTestimonials() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(testimonials).orderBy(desc(testimonials.createdAt));
}

export async function updateTestimonial(data: { id: number; isApproved?: boolean; isVisible?: boolean }) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { id, ...updates } = data;
  await db.update(testimonials).set(updates).where(eq(testimonials.id, id));
}

export async function deleteTestimonial(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(testimonials).where(eq(testimonials.id, id));
}

// Gallery
export async function getVisibleGalleryImages() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(galleryImages)
    .where(eq(galleryImages.isVisible, true))
    .orderBy(asc(galleryImages.sortOrder));
}

export async function getAllGalleryImages() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(galleryImages).orderBy(asc(galleryImages.sortOrder));
}

export async function createGalleryImage(data: { imageUrl: string; title?: string; description?: string; isVisible: boolean }) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(galleryImages).values(data);
}

export async function updateGalleryImage(data: { id: number; isVisible?: boolean }) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { id, ...updates } = data;
  await db.update(galleryImages).set(updates).where(eq(galleryImages.id, id));
}

export async function deleteGalleryImage(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(galleryImages).where(eq(galleryImages.id, id));
}

// Site Settings
export async function getSetting(key: string) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(siteSettings).where(eq(siteSettings.settingKey, key)).limit(1);
  return result[0]?.settingValue || null;
}

export async function getAllSettings() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(siteSettings);
}
