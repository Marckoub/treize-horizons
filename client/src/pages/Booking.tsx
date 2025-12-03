import { useEffect } from "react";
import { useRoute, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, ArrowLeft } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { trpc } from "@/lib/trpc";
import { APP_TITLE } from "@/const";

export default function Booking() {
  const [, params] = useRoute("/booking/:productSlug");
  const slug = params?.productSlug || "";

  const { data: product, isLoading } = trpc.products.getBySlug.useQuery({ slug });

  useEffect(() => {
    document.title = `Book ${product?.name || 'Product'} - ${APP_TITLE}`;
  }, [product]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <div className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground">Loading...</p>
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

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <div className="container py-6">
        <Link href={`/products/${slug}`}>
          <Button variant="ghost" size="sm">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Product
          </Button>
        </Link>
      </div>

      <section className="py-8">
        <div className="container max-w-4xl">
          <h1 className="text-4xl font-bold text-foreground mb-8">Book {product.name}</h1>

          <Card>
            <CardContent className="p-8 text-center">
              <Calendar className="h-16 w-16 text-primary mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-foreground mb-4">
                Booking System Coming Soon
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Our online booking system is currently being finalized. In the meantime, please request a quote and our team will assist you with your booking.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/quote">
                  <Button size="lg">Request a Quote</Button>
                </Link>
                <Link href="/contact">
                  <Button size="lg" variant="outline">Contact Us</Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
}
