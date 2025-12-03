import { useEffect, useState } from "react";
import { useRoute, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Calendar, Shield, CheckCircle } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { trpc } from "@/lib/trpc";
import { APP_TITLE } from "@/const";

export default function ProductDetail() {
  const [, params] = useRoute("/products/:slug");
  const slug = params?.slug || "";
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const { data: product, isLoading } = trpc.products.getBySlug.useQuery({ slug });

  useEffect(() => {
    if (product) {
      document.title = `${product.name} - ${APP_TITLE}`;
    }
  }, [product]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <div className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground">Loading product...</p>
        </div>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">Product Not Found</h1>
            <Link href="/products">
              <Button>Back to Products</Button>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const formatPrice = (price: number) => `£${(price / 100).toFixed(2)}`;

  const parseImages = (images: string | null) => {
    if (!images) return [];
    try {
      return JSON.parse(images);
    } catch {
      return [];
    }
  };

  const parseSpecifications = (specs: string | null) => {
    if (!specs) return null;
    try {
      return JSON.parse(specs);
    } catch {
      return null;
    }
  };

  const images = parseImages(product.images);
  const mainImage = images[selectedImageIndex] || images[0] || "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=1200&h=900&fit=crop";
  const specifications = parseSpecifications(product.specifications);

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Back Button */}
      <div className="container py-6">
        <Link href="/products">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Products
          </Button>
        </Link>
      </div>

      {/* Product Details */}
      <section className="py-8">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Images */}
            <div>
              <div className="aspect-[4/3] overflow-hidden rounded-lg mb-4">
                <img
                  src={mainImage}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              {images.length > 1 && (
                <div className="grid grid-cols-4 gap-4">
                  {images.map((image: string, index: number) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImageIndex(index)}
                      className={`aspect-square overflow-hidden rounded-lg border-2 transition-colors ${
                        selectedImageIndex === index ? "border-primary" : "border-transparent"
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${product.name} ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Details */}
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-4">{product.name}</h1>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-sm text-muted-foreground">From</span>
                <span className="text-4xl font-bold text-primary">
                  {formatPrice(product.basePrice)}
                </span>
                <span className="text-sm text-muted-foreground">per hire</span>
              </div>

              <p className="text-lg text-muted-foreground mb-8">{product.description}</p>

              {/* Features */}
              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-primary" />
                  <span className="text-foreground">Flexible booking dates</span>
                </div>
                <div className="flex items-center gap-3">
                  <Shield className="h-5 w-5 text-primary" />
                  <span className="text-foreground">Fully insured</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span className="text-foreground">Professional setup included</span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link href={`/booking/${product.slug}`}>
                  <Button size="lg" className="w-full sm:w-auto">
                    Book Now
                  </Button>
                </Link>
                <Link href="/quote">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto">
                    Get a Quote
                  </Button>
                </Link>
              </div>

              <Separator className="my-8" />

              {/* Specifications */}
              {specifications && (
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-4">Specifications</h2>
                  <Card>
                    <CardContent className="p-6">
                      <dl className="space-y-3">
                        {Object.entries(specifications).map(([key, value]) => {
                          if (key === 'features' && Array.isArray(value)) {
                            return (
                              <div key={key}>
                                <dt className="font-semibold text-foreground capitalize mb-2">
                                  {key.replace(/_/g, ' ')}
                                </dt>
                                <dd className="text-muted-foreground">
                                  <ul className="space-y-1">
                                    {value.map((feature, index) => (
                                      <li key={index} className="flex items-start gap-2">
                                        <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                        <span>{feature}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </dd>
                              </div>
                            );
                          }
                          return (
                            <div key={key} className="flex justify-between">
                              <dt className="font-semibold text-foreground capitalize">
                                {key.replace(/_/g, ' ')}
                              </dt>
                              <dd className="text-muted-foreground">{String(value)}</dd>
                            </div>
                          );
                        })}
                      </dl>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6">
                <Calendar className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-bold text-foreground mb-2">Easy Booking</h3>
                <p className="text-muted-foreground">
                  Check availability and book online in minutes with our simple booking system
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <Shield className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-bold text-foreground mb-2">Fully Insured</h3>
                <p className="text-muted-foreground">
                  All our products and services are comprehensively insured for your peace of mind
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <CheckCircle className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-bold text-foreground mb-2">Professional Service</h3>
                <p className="text-muted-foreground">
                  Our experienced team handles delivery, setup, and collection with care
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
