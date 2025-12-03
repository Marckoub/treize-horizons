import { useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search, Calendar, CheckCircle, Truck, Star, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { APP_TITLE } from "@/const";

export default function HowItWorks() {
  useEffect(() => {
    document.title = `How It Works - ${APP_TITLE}`;
  }, []);

  const steps = [
    {
      icon: Search,
      title: "Browse & Select",
      description: "Explore our collection of premium bubble tents and event products. View detailed specifications, images, and pricing for each product.",
    },
    {
      icon: Calendar,
      title: "Check Availability",
      description: "Select your desired dates and instantly check availability. Our system shows real-time availability for all products.",
    },
    {
      icon: CheckCircle,
      title: "Customize Your Order",
      description: "Choose from optional add-ons like lighting packages, heating systems, and furniture sets to enhance your experience.",
    },
    {
      icon: Truck,
      title: "Delivery & Setup",
      description: "Our professional team delivers and sets up everything for you. We ensure everything is perfect before your event.",
    },
    {
      icon: Star,
      title: "Enjoy Your Event",
      description: "Relax and enjoy your special occasion. We'll collect everything after your event, making the process completely hassle-free.",
    },
  ];

  const features = [
    {
      title: "Instant Availability",
      description: "Check product availability in real-time and book instantly online",
    },
    {
      title: "Transparent Pricing",
      description: "See all costs upfront including delivery fees based on your postcode",
    },
    {
      title: "Professional Service",
      description: "Expert delivery, setup, and collection handled by our experienced team",
    },
    {
      title: "Flexible Options",
      description: "Customize your hire with optional add-ons and extended rental periods",
    },
    {
      title: "Fully Insured",
      description: "All products and services are comprehensively insured for your peace of mind",
    },
    {
      title: "Support Available",
      description: "Our team is always ready to help with any questions or special requirements",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Header */}
      <section className="bg-gradient-to-br from-primary/10 to-accent/10 py-16 md:py-24">
        <div className="container text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            How It Works
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Booking with {APP_TITLE} is simple and straightforward. Here's how we make your event special.
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="space-y-16">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isEven = index % 2 === 0;
              
              return (
                <div key={index} className={`grid lg:grid-cols-2 gap-12 items-center ${!isEven ? 'lg:flex-row-reverse' : ''}`}>
                  <div className={isEven ? 'lg:order-1' : 'lg:order-2'}>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground font-bold text-xl">
                        {index + 1}
                      </div>
                      <Icon className="h-10 w-10 text-primary" />
                    </div>
                    <h2 className="text-3xl font-bold text-foreground mb-4">{step.title}</h2>
                    <p className="text-lg text-muted-foreground">{step.description}</p>
                  </div>
                  <div className={isEven ? 'lg:order-2' : 'lg:order-1'}>
                    <Card className="bg-muted/30">
                      <CardContent className="p-8 aspect-[4/3] flex items-center justify-center">
                        <Icon className="h-32 w-32 text-primary/20" />
                      </CardContent>
                    </Card>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Choose {APP_TITLE}?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We've designed our service to be as seamless and stress-free as possible
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                    <h3 className="font-bold text-foreground">{feature.title}</h3>
                  </div>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Browse our products and start planning your unforgettable event today
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products">
              <Button size="lg" variant="secondary">
                Browse Products
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/quote">
              <Button 
                size="lg" 
                variant="outline" 
                className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              >
                Get a Quote
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
