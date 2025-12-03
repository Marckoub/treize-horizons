import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import * as schema from "../drizzle/schema.js";

const connection = await mysql.createConnection(process.env.DATABASE_URL);
const db = drizzle(connection, { schema, mode: "default" });

console.log("🌱 Seeding database...");

// Seed Categories
const bubbleTentsCategory = await db.insert(schema.categories).values({
  name: "Bubble Tents",
  slug: "bubble-tents",
  description: "Transparent bubble tents perfect for glamping, events, and unique outdoor experiences. Create magical moments under the stars with our premium bubble tent collection.",
  image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&h=600&fit=crop",
  isActive: true,
  displayOrder: 1,
}).onDuplicateKeyUpdate({ set: { updatedAt: new Date() } });

console.log("✅ Categories seeded");

// Seed Products
const products = [
  {
    categoryId: 1,
    name: "Classic Bubble Tent",
    slug: "classic-bubble-tent",
    description: "Our signature transparent bubble tent offers 360-degree views of your surroundings. Perfect for romantic getaways, stargazing, or unique event experiences. Features a spacious interior with room for comfortable furnishings.",
    specifications: JSON.stringify({
      diameter: "4 meters",
      height: "2.5 meters",
      capacity: "2-4 people",
      material: "0.8mm PVC/TPU",
      weight: "45kg",
      setup_time: "30 minutes",
      features: ["Silent blower included", "Waterproof", "UV resistant", "Easy entry tunnel"]
    }),
    basePrice: 25000, // £250.00
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&h=600&fit=crop"
    ]),
    isActive: true,
  },
  {
    categoryId: 1,
    name: "Luxury Bubble Tent",
    slug: "luxury-bubble-tent",
    description: "Experience ultimate comfort with our luxury bubble tent. Features a separate bedroom area, enhanced insulation, and premium finishing. Ideal for upscale events and exclusive glamping experiences.",
    specifications: JSON.stringify({
      diameter: "5 meters",
      height: "3 meters",
      capacity: "4-6 people",
      material: "1.0mm PVC/TPU",
      weight: "65kg",
      setup_time: "45 minutes",
      features: ["Ultra-quiet blower", "Double-wall insulation", "Separate bedroom", "Premium entrance tunnel", "LED lighting system"]
    }),
    basePrice: 45000, // £450.00
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&h=600&fit=crop"
    ]),
    isActive: true,
  },
  {
    categoryId: 1,
    name: "Garden Bubble Tent",
    slug: "garden-bubble-tent",
    description: "Perfect for garden parties and outdoor events. Our garden bubble tent provides weather protection while maintaining stunning views. Great for dining experiences, workshops, or private celebrations.",
    specifications: JSON.stringify({
      diameter: "3.5 meters",
      height: "2.3 meters",
      capacity: "2-3 people",
      material: "0.7mm PVC",
      weight: "35kg",
      setup_time: "20 minutes",
      features: ["Compact design", "Easy transport", "Weather resistant", "Quick setup"]
    }),
    basePrice: 18000, // £180.00
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=800&h=600&fit=crop"
    ]),
    isActive: true,
  },
];

for (const product of products) {
  await db.insert(schema.products).values(product).onDuplicateKeyUpdate({ set: { updatedAt: new Date() } });
}

console.log("✅ Products seeded");

// Seed Add-ons
const addOns = [
  {
    name: "LED Lighting Package",
    description: "Create the perfect ambiance with our customizable LED lighting system. Multiple color options and dimming control included.",
    price: 5000, // £50.00
    isActive: true,
  },
  {
    name: "Heating System",
    description: "Stay warm and comfortable with our efficient heating system. Perfect for cooler evenings and winter events.",
    price: 7500, // £75.00
    isActive: true,
  },
  {
    name: "Luxury Bedding Package",
    description: "Premium bedding including mattress, pillows, duvet, and high-thread-count linens for ultimate comfort.",
    price: 10000, // £100.00
    isActive: true,
  },
  {
    name: "Furniture Set",
    description: "Complete furniture package including table, chairs, and decorative elements to enhance your bubble tent experience.",
    price: 8000, // £80.00
    isActive: true,
  },
  {
    name: "Extended Setup Service",
    description: "Professional setup and styling service. Our team will create the perfect atmosphere for your event.",
    price: 15000, // £150.00
    isActive: true,
  },
];

for (const addOn of addOns) {
  await db.insert(schema.addOns).values(addOn).onDuplicateKeyUpdate({ set: { updatedAt: new Date() } });
}

console.log("✅ Add-ons seeded");

// Seed Delivery Zones
const deliveryZones = [
  { name: "Central London", postcodePrefix: "W", deliveryFee: 5000, isActive: true },
  { name: "North London", postcodePrefix: "N", deliveryFee: 6000, isActive: true },
  { name: "East London", postcodePrefix: "E", deliveryFee: 6000, isActive: true },
  { name: "South London", postcodePrefix: "S", deliveryFee: 7000, isActive: true },
  { name: "West London", postcodePrefix: "SW", deliveryFee: 6500, isActive: true },
  { name: "Greater London", postcodePrefix: "RM", deliveryFee: 10000, isActive: true },
  { name: "Home Counties", postcodePrefix: "AL", deliveryFee: 15000, isActive: true },
];

for (const zone of deliveryZones) {
  await db.insert(schema.deliveryZones).values(zone).onDuplicateKeyUpdate({ set: { updatedAt: new Date() } });
}

console.log("✅ Delivery zones seeded");

// Seed Sample Testimonials
const testimonials = [
  {
    customerName: "Sarah & James Mitchell",
    eventType: "Wedding",
    rating: 5,
    comment: "The bubble tent was the highlight of our wedding! Our guests absolutely loved the unique experience. The setup was professional and the tent looked stunning. Highly recommend Treize Horizons!",
    isApproved: true,
    isVisible: true,
  },
  {
    customerName: "Corporate Events Ltd",
    eventType: "Corporate Event",
    rating: 5,
    comment: "We hired bubble tents for our company retreat and they were perfect. Great for team building activities and the transparent design created an amazing atmosphere. Excellent service from start to finish.",
    isApproved: true,
    isVisible: true,
  },
  {
    customerName: "Emma Thompson",
    eventType: "Birthday Party",
    rating: 5,
    comment: "Booked the luxury bubble tent for my husband's 40th birthday. It was magical! The kids loved it and it made for incredible photos. The team was professional and helpful throughout.",
    isApproved: true,
    isVisible: true,
  },
];

for (const testimonial of testimonials) {
  await db.insert(schema.testimonials).values(testimonial);
}

console.log("✅ Testimonials seeded");

// Seed Gallery Images
const galleryImages = [
  {
    title: "Romantic Evening Setup",
    description: "Bubble tent setup for a romantic dinner under the stars",
    imageUrl: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=1200&h=800&fit=crop",
    eventType: "Romantic",
    isVisible: true,
    sortOrder: 1,
  },
  {
    title: "Wedding Celebration",
    description: "Beautiful bubble tent at an outdoor wedding venue",
    imageUrl: "https://images.unsplash.com/photo-1519167758481-83f29da8c0f0?w=1200&h=800&fit=crop",
    eventType: "Wedding",
    isVisible: true,
    sortOrder: 2,
  },
  {
    title: "Garden Party",
    description: "Bubble tent setup for an elegant garden party",
    imageUrl: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=1200&h=800&fit=crop",
    eventType: "Party",
    isVisible: true,
    sortOrder: 3,
  },
];

for (const image of galleryImages) {
  await db.insert(schema.galleryImages).values(image);
}

console.log("✅ Gallery images seeded");

// Seed Site Settings
const settings = [
  { settingKey: "site_email", settingValue: "info@treizehorizons.com" },
  { settingKey: "site_phone", settingValue: "+44 20 1234 5678" },
  { settingKey: "site_address", settingValue: "London, United Kingdom" },
  { settingKey: "booking_lead_time_days", settingValue: "7" },
  { settingKey: "max_booking_days", settingValue: "365" },
];

for (const setting of settings) {
  await db.insert(schema.siteSettings).values(setting).onDuplicateKeyUpdate({ set: { updatedAt: new Date() } });
}

console.log("✅ Site settings seeded");

await connection.end();
console.log("🎉 Database seeding completed!");
