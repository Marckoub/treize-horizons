import { useEffect } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { APP_TITLE } from "@/const";

export default function Terms() {
  useEffect(() => {
    document.title = `Terms & Conditions - ${APP_TITLE}`;
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <section className="py-16">
        <div className="container max-w-4xl">
          <h1 className="text-4xl font-bold text-foreground mb-8">Terms & Conditions</h1>
          
          <div className="prose prose-slate max-w-none">
            <p className="text-muted-foreground mb-6">
              Last updated: December 2024
            </p>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">1. Agreement to Terms</h2>
              <p className="text-muted-foreground mb-4">
                By accessing and using the services provided by {APP_TITLE}, you agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our services.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">2. Booking and Payment</h2>
              <p className="text-muted-foreground mb-4">
                All bookings are subject to availability. A deposit is required to confirm your booking, with the balance due before the event date. Prices include delivery, setup, and collection within our standard service areas. Additional charges may apply for locations outside our standard service area.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">3. Cancellation Policy</h2>
              <p className="text-muted-foreground mb-4">
                Cancellations made more than 14 days before the event date will receive a full refund minus a 10% administration fee. Cancellations made 7-14 days before the event will receive a 50% refund. Cancellations made less than 7 days before the event are non-refundable.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">4. Product Care and Damage</h2>
              <p className="text-muted-foreground mb-4">
                You are responsible for the care of hired products during the rental period. Any damage beyond normal wear and tear will be charged to the customer. Products should be used only as intended and in accordance with our instructions.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">5. Weather and Force Majeure</h2>
              <p className="text-muted-foreground mb-4">
                We reserve the right to postpone or cancel setup in extreme weather conditions for safety reasons. In cases of force majeure (events beyond our reasonable control), we will work with you to reschedule or provide a full refund.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">6. Liability and Insurance</h2>
              <p className="text-muted-foreground mb-4">
                All our products and services are fully insured. However, we recommend that you have appropriate event insurance. We are not liable for any indirect or consequential losses arising from the use of our products.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">7. Site Requirements</h2>
              <p className="text-muted-foreground mb-4">
                You must ensure that the site is suitable for the installation of hired products. This includes providing adequate space, access, and power supply where required. We reserve the right to refuse installation if the site is deemed unsuitable.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">8. Modifications</h2>
              <p className="text-muted-foreground mb-4">
                We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting to our website. Your continued use of our services constitutes acceptance of any modifications.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">9. Contact Information</h2>
              <p className="text-muted-foreground">
                If you have any questions about these Terms and Conditions, please contact us at info@treizehorizons.com or +44 20 1234 5678.
              </p>
            </section>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
