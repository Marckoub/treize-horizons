import { z } from "zod";
import { publicProcedure, adminProcedure, router } from "../_core/trpc";
import { invokeLLM } from "../_core/llm";
import * as db from "../db";

export const aiRouter = router({
  // AI Chatbot for customer support
  chat: publicProcedure
    .input(
      z.object({
        message: z.string(),
        conversationHistory: z.array(
          z.object({
            role: z.enum(["user", "assistant"]),
            content: z.string(),
          })
        ),
      })
    )
    .mutation(async ({ input }) => {
      const { message, conversationHistory } = input;

      // Get product and category info for context
      const products = await db.getAllProducts();
      const categories = await db.getActiveCategories();

      const systemPrompt = `You are a helpful customer service assistant for Treize Horizons, a premium event hire company specializing in transparent bubble tents.

**Our Products:**
${products.map(p => `- ${p.name}: ${p.description} (£${(p.basePrice / 100).toFixed(2)}/day)`).join('\n')}

**Categories:**
${categories.map(c => `- ${c.name}: ${c.description || ''}`).join('\n')}

**Key Information:**
- We offer bubble tent hire for weddings, corporate events, glamping, and special celebrations
- Delivery is available across the UK with zone-based pricing
- Minimum booking notice is typically 7 days
- We provide setup and takedown services
- Add-ons available: lighting, heating, furniture, decorations
- All tents are weather-resistant and suitable for year-round use

**Your Role:**
- Answer questions about products, pricing, and availability
- Help customers choose the right tent for their event
- Provide information about delivery zones and logistics
- Explain the booking process
- Be friendly, professional, and enthusiastic
- If you don't know something specific, suggest they contact us directly

**Important:**
- Don't make up specific dates or availability - suggest they check the booking calendar
- Don't quote exact prices for complex bookings - suggest they request a quote
- Always be honest if you're unsure about something`;

      const messages = [
        { role: "system" as const, content: systemPrompt },
        ...conversationHistory.map((msg) => ({
          role: msg.role as "user" | "assistant",
          content: msg.content,
        })),
        { role: "user" as const, content: message },
      ];

      const response = await invokeLLM({ messages });

      return {
        message: response.choices[0]?.message?.content || "I apologize, but I'm having trouble responding. Please try again.",
      };
    }),

  // Product recommendations based on event type
  getRecommendations: publicProcedure
    .input(
      z.object({
        eventType: z.string(),
        guestCount: z.number().optional(),
        budget: z.number().optional(),
      })
    )
    .query(async ({ input }) => {
      const { eventType, guestCount, budget } = input;

      const products = await db.getAllProducts();
      const addOns = await db.getActiveAddOns();

      const systemPrompt = `You are a product recommendation expert for Treize Horizons event hire.

**Available Products:**
${products.map(p => `- ${p.name}: ${p.description} (£${(p.basePrice / 100).toFixed(2)}/day, capacity: ${p.specifications})`).join('\n')}

**Available Add-ons:**
${addOns.map(a => `- ${a.name}: ${a.description || ''} (£${(a.price / 100).toFixed(2)})`).join('\n')}

**Task:**
Recommend the best products and add-ons for this event:
- Event Type: ${eventType}
${guestCount ? `- Guest Count: ${guestCount}` : ''}
${budget ? `- Budget: £${budget}` : ''}

Provide:
1. Primary product recommendation with reasoning
2. 2-3 relevant add-ons
3. Brief explanation of why this combination works

Format as JSON:
{
  "primaryProduct": "product name",
  "reasoning": "why this is perfect",
  "recommendedAddOns": ["addon1", "addon2"],
  "totalEstimate": number,
  "explanation": "brief summary"
}`;

      const response = await invokeLLM({
        messages: [{ role: "user", content: systemPrompt }] as any,
        response_format: {
          type: "json_schema",
          json_schema: {
            name: "product_recommendations",
            strict: true,
            schema: {
              type: "object",
              properties: {
                primaryProduct: { type: "string" },
                reasoning: { type: "string" },
                recommendedAddOns: {
                  type: "array",
                  items: { type: "string" },
                },
                totalEstimate: { type: "number" },
                explanation: { type: "string" },
              },
              required: ["primaryProduct", "reasoning", "recommendedAddOns", "totalEstimate", "explanation"],
              additionalProperties: false,
            },
          },
        },
      });

      const content = response.choices[0]?.message?.content;
      if (!content || typeof content !== 'string') {
        throw new Error("Failed to generate recommendations");
      }

      return JSON.parse(content);
    }),

  // Smart pricing suggestions for admins
  getPricingSuggestion: adminProcedure
    .input(
      z.object({
        productId: z.number(),
        startDate: z.date(),
        endDate: z.date(),
        eventType: z.string().optional(),
      })
    )
    .query(async ({ input }) => {
      const { productId, startDate, endDate, eventType } = input;

      const allProducts = await db.getAllProducts();
      const product = allProducts.find(p => p.id === productId);
      if (!product) {
        throw new Error("Product not found");
      }

      // Get historical bookings for this product
      const allBookings = await db.getAllBookings();
      const bookings = allBookings.filter(b => b.productId === productId);

      const duration = Math.ceil(
        (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)
      );

      const avgDuration = bookings.length > 0 
        ? (bookings.reduce((sum: number, b: any) => sum + Math.ceil((b.endDate.getTime() - b.startDate.getTime()) / (1000 * 60 * 60 * 24)), 0) / bookings.length).toFixed(1)
        : 0;

      const systemPrompt = `You are a pricing optimization expert for event hire services.

**Product:** ${product.name}
**Base Price:** £${(product.basePrice / 100).toFixed(2)}/day
**Booking Duration:** ${duration} days
**Start Date:** ${startDate.toISOString().split('T')[0]}
**Event Type:** ${eventType || 'Not specified'}

**Historical Data:**
- Total bookings: ${bookings.length}
- Average booking duration: ${avgDuration} days

**Task:**
Suggest optimal pricing considering:
1. Seasonality (month and day of week)
2. Booking duration (longer = discount)
3. Event type (weddings typically pay premium)
4. Demand patterns

Provide JSON:
{
  "suggestedPricePerDay": number (in pence),
  "totalPrice": number (in pence),
  "discount": number (percentage),
  "reasoning": "explanation",
  "confidence": "high/medium/low"
}`;

      const response = await invokeLLM({
        messages: [{ role: "user", content: systemPrompt }] as any,
        response_format: {
          type: "json_schema",
          json_schema: {
            name: "pricing_suggestion",
            strict: true,
            schema: {
              type: "object",
              properties: {
                suggestedPricePerDay: { type: "number" },
                totalPrice: { type: "number" },
                discount: { type: "number" },
                reasoning: { type: "string" },
                confidence: { type: "string", enum: ["high", "medium", "low"] },
              },
              required: ["suggestedPricePerDay", "totalPrice", "discount", "reasoning", "confidence"],
              additionalProperties: false,
            },
          },
        },
      });

      const content = response.choices[0]?.message?.content;
      if (!content || typeof content !== 'string') {
        throw new Error("Failed to generate pricing suggestion");
      }

      return JSON.parse(content);
    }),

  // Email response assistant for enquiries
  generateEmailResponse: adminProcedure
    .input(
      z.object({
        enquiryId: z.number(),
      })
    )
    .query(async ({ input }) => {
      const allEnquiries = await db.getAllEnquiries();
      const enquiry = allEnquiries.find(e => e.id === input.enquiryId);
      if (!enquiry) {
        throw new Error("Enquiry not found");
      }

      const systemPrompt = `You are a professional customer service representative for Treize Horizons.

**Customer Enquiry:**
Name: ${enquiry.name}
Email: ${enquiry.email}
Phone: ${enquiry.phone || 'Not provided'}
Message: ${enquiry.message}

**Task:**
Draft a professional, friendly email response that:
1. Thanks them for their enquiry
2. Addresses their specific questions/needs
3. Provides relevant information about our services
4. Invites them to book or ask follow-up questions
5. Includes a professional sign-off

Keep it warm, professional, and helpful. Use proper email formatting.`;

      const response = await invokeLLM({
        messages: [{ role: "user", content: systemPrompt }],
      });

      const content = response.choices[0]?.message?.content;
      const emailDraft = typeof content === 'string' ? content : "Failed to generate email response";

      return { emailDraft };
    }),
});
