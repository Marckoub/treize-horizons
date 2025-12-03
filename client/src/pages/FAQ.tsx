import { useEffect } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { APP_TITLE } from "@/const";
import { Link } from "wouter";

export default function FAQ() {
  useEffect(() => {
    document.title = `FAQ - ${APP_TITLE}`;
  }, []);

  const faqs = [
    {
      category: "Booking & Availability",
      questions: [
        {
          q: "How far in advance should I book?",
          a: "We recommend booking at least 2-4 weeks in advance, especially for peak seasons (summer months and holidays). However, we can sometimes accommodate last-minute bookings depending on availability.",
        },
        {
          q: "How do I check availability?",
          a: "You can check availability directly on our website by selecting your desired product and dates. Our system will instantly show you if the product is available for your chosen dates.",
        },
        {
          q: "Can I modify or cancel my booking?",
          a: "Yes, you can modify or cancel your booking. Please contact us as soon as possible. Cancellation terms vary depending on how close to the event date you cancel. Please refer to our Terms & Conditions for full details.",
        },
      ],
    },
    {
      category: "Pricing & Payment",
      questions: [
        {
          q: "What's included in the price?",
          a: "Our base price includes the product hire, delivery, professional setup, and collection. Additional services like extended setup, lighting packages, and heating systems are available as add-ons.",
        },
        {
          q: "Are there any additional costs?",
          a: "The main additional cost is the delivery fee, which varies based on your postcode. You can see the exact delivery fee during the booking process. Optional add-ons are also available to enhance your experience.",
        },
        {
          q: "What payment methods do you accept?",
          a: "We accept all major credit and debit cards through our secure payment system. A deposit is required to confirm your booking, with the balance due before the event date.",
        },
      ],
    },
    {
      category: "Setup & Installation",
      questions: [
        {
          q: "Do you set up the products?",
          a: "Yes! Professional setup is included in all our hires. Our experienced team will deliver, install, and ensure everything is working perfectly before your event.",
        },
        {
          q: "How long does setup take?",
          a: "Setup time varies by product. Bubble tents typically take 30-45 minutes to install. We'll coordinate with you to arrange a convenient setup time.",
        },
        {
          q: "What space is required?",
          a: "Space requirements vary by product. For bubble tents, you'll need a flat, clear area slightly larger than the tent dimensions. We'll provide specific requirements when you book.",
        },
        {
          q: "Can products be set up indoors?",
          a: "Some products can be set up indoors if there's sufficient space and ventilation. Please contact us to discuss your specific venue and requirements.",
        },
      ],
    },
    {
      category: "Product Care & Safety",
      questions: [
        {
          q: "Are the products insured?",
          a: "Yes, all our products and services are fully insured. We also recommend that you have appropriate event insurance for your occasion.",
        },
        {
          q: "What happens in bad weather?",
          a: "Our bubble tents are designed to withstand typical UK weather conditions. However, in extreme weather (high winds, storms), we may need to postpone setup for safety reasons. We'll work with you to find a solution.",
        },
        {
          q: "How do I care for the product during my hire?",
          a: "We'll provide full care instructions during setup. Generally, products should be kept clean, used as intended, and protected from damage. Any damage or issues should be reported to us immediately.",
        },
      ],
    },
    {
      category: "Events & Usage",
      questions: [
        {
          q: "What types of events are the products suitable for?",
          a: "Our products are perfect for weddings, corporate events, birthday parties, festivals, glamping experiences, and any special occasion where you want to create a unique atmosphere.",
        },
        {
          q: "How many people can fit in a bubble tent?",
          a: "Capacity varies by tent size. Our Classic Bubble Tent accommodates 2-4 people, the Luxury model fits 4-6 people, and the Garden tent is suitable for 2-3 people. Check individual product specifications for details.",
        },
        {
          q: "Can I decorate the products?",
          a: "Yes, you can add decorations! However, please avoid anything that could damage the product (no nails, pins, or permanent fixtures). We offer optional furniture and lighting packages to enhance your setup.",
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Header */}
      <section className="bg-gradient-to-br from-primary/10 to-accent/10 py-16">
        <div className="container text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Find answers to common questions about our products and services
          </p>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-16">
        <div className="container max-w-4xl">
          <div className="space-y-8">
            {faqs.map((category, categoryIndex) => (
              <div key={categoryIndex}>
                <h2 className="text-2xl font-bold text-foreground mb-4">{category.category}</h2>
                <Card>
                  <CardContent className="p-6">
                    <Accordion type="single" collapsible className="w-full">
                      {category.questions.map((faq, faqIndex) => (
                        <AccordionItem key={faqIndex} value={`item-${categoryIndex}-${faqIndex}`}>
                          <AccordionTrigger className="text-left">
                            {faq.q}
                          </AccordionTrigger>
                          <AccordionContent className="text-muted-foreground">
                            {faq.a}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-16 bg-muted/30">
        <div className="container text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Still Have Questions?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Can't find the answer you're looking for? Our friendly team is here to help
          </p>
          <Link href="/contact">
            <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-8">
              Contact Us
            </button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
