import { useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Users, Award, Target } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { APP_TITLE, APP_SLOGAN } from "@/const";

export default function About() {
  useEffect(() => {
    document.title = `About Us - ${APP_TITLE}`;
  }, []);

  const values = [
    {
      icon: Heart,
      title: "Passion for Excellence",
      description: "We're passionate about creating unforgettable experiences through premium event products and exceptional service.",
    },
    {
      icon: Users,
      title: "Customer First",
      description: "Your satisfaction is our priority. We work closely with you to ensure every detail exceeds expectations.",
    },
    {
      icon: Award,
      title: "Quality Guaranteed",
      description: "All our products are maintained to the highest standards and fully insured for your peace of mind.",
    },
    {
      icon: Target,
      title: "Innovation Driven",
      description: "We continuously source unique and innovative products to keep your events fresh and exciting.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero */}
      <section className="bg-gradient-to-br from-primary/10 to-accent/10 py-16 md:py-24">
        <div className="container text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            About {APP_TITLE}
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            {APP_SLOGAN}
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-lg text-muted-foreground">
                <p>
                  Founded with a vision to revolutionize the event hire industry, {APP_TITLE} has grown to become a trusted partner for unforgettable celebrations across the UK.
                </p>
                <p>
                  What started as a passion for creating unique event experiences has evolved into a comprehensive service offering premium products that you won't find anywhere else. From transparent bubble tents to innovative event solutions, we source and maintain the most exceptional event hire products available.
                </p>
                <p>
                  Today, we're proud to serve weddings, corporate events, festivals, and private celebrations, helping our clients create memories that last a lifetime.
                </p>
              </div>
            </div>
            <div className="aspect-[4/3] overflow-hidden rounded-lg shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&h=600&fit=crop"
                alt="Event setup"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Values
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index}>
                  <CardContent className="p-6 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Why Choose Us
            </h2>
            <div className="space-y-6 text-lg text-muted-foreground">
              <p>
                <strong className="text-foreground">Unique Products:</strong> We specialize in one-of-a-kind event hire products that will make your occasion stand out.
              </p>
              <p>
                <strong className="text-foreground">Professional Service:</strong> Our experienced team handles everything from delivery to setup, ensuring a seamless experience.
              </p>
              <p>
                <strong className="text-foreground">Quality Assurance:</strong> Every product is meticulously maintained and inspected before each hire.
              </p>
              <p>
                <strong className="text-foreground">Comprehensive Insurance:</strong> All our products and services are fully insured for your complete peace of mind.
              </p>
              <p>
                <strong className="text-foreground">Flexible Booking:</strong> Easy online booking with transparent pricing and instant availability checks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Create Something Special?
          </h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Let's work together to make your event truly unforgettable
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products">
              <Button size="lg" variant="secondary">
                Browse Products
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                Get in Touch
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
