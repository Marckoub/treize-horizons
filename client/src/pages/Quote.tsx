import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { trpc } from "@/lib/trpc";
import { APP_TITLE } from "@/const";
import { toast } from "sonner";
import { Link } from "wouter";

export default function Quote() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    eventType: "",
    message: "",
  });

  useEffect(() => {
    document.title = `Get a Quote - ${APP_TITLE}`;
  }, []);

  const createEnquiry = trpc.enquiries.create.useMutation({
    onSuccess: () => {
      toast.success("Quote request received! We'll get back to you within 24 hours.");
      setFormData({ name: "", email: "", phone: "", eventType: "", message: "" });
    },
    onError: (error) => {
      toast.error(error.message || "Failed to send quote request. Please try again.");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createEnquiry.mutate(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Header */}
      <section className="bg-gradient-to-br from-primary/10 to-accent/10 py-16">
        <div className="container text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Get a Quote
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Tell us about your event and we'll provide a personalized quote
          </p>
        </div>
      </section>

      {/* Quote Form */}
      <section className="py-16">
        <div className="container max-w-2xl">
          <Card>
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Smith"
                  />
                </div>

                <div>
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+44 20 1234 5678"
                  />
                </div>

                <div>
                  <Label htmlFor="eventType">Event Type</Label>
                  <Input
                    id="eventType"
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleChange}
                    placeholder="e.g., Wedding, Corporate Event, Birthday Party"
                  />
                </div>

                <div>
                  <Label htmlFor="message">Event Details *</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    placeholder="Please provide details about your event: date, location, number of guests, products you're interested in, and any special requirements..."
                  />
                </div>

                <Button type="submit" size="lg" className="w-full" disabled={createEnquiry.isPending}>
                  {createEnquiry.isPending ? "Sending..." : "Request Quote"}
                </Button>

                <p className="text-sm text-muted-foreground text-center">
                  We typically respond to quote requests within 24 hours
                </p>
              </form>
            </CardContent>
          </Card>

          <div className="mt-8 text-center">
            <p className="text-muted-foreground mb-4">
              Prefer to book directly? Browse our products and check availability
            </p>
            <Link href="/products">
              <Button variant="outline">Browse Products</Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
