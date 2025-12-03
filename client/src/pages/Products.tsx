import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, ArrowRight } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import AIRecommendations from "@/components/AIRecommendations";
import { trpc } from "@/lib/trpc";
import { APP_TITLE } from "@/const";

export default function Products() {
  const [location] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);

  const { data: categories } = trpc.categories.getActive.useQuery();
  const { data: allProducts } = trpc.products.getActive.useQuery();
  const { data: searchResults } = trpc.products.search.useQuery(
    { query: searchQuery },
    { enabled: searchQuery.length > 2 }
  );

  useEffect(() => {
    document.title = `Products - ${APP_TITLE}`;
    
    // Check for category filter in URL
    const params = new URLSearchParams(location.split('?')[1]);
    const categorySlug = params.get('category');
    if (categorySlug && categories) {
      const category = categories.find(c => c.slug === categorySlug);
      if (category) {
        setSelectedCategory(category.id);
      }
    }
  }, [location, categories]);

  // Filter products
  const displayProducts = searchQuery.length > 2 
    ? searchResults 
    : selectedCategory 
    ? allProducts?.filter(p => p.categoryId === selectedCategory)
    : allProducts;

  const formatPrice = (price: number) => {
    return `£${(price / 100).toFixed(2)}`;
  };

  const parseImages = (images: string | null) => {
    if (!images) return [];
    try {
      return JSON.parse(images);
    } catch {
      return [];
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Header */}
      <section className="bg-gradient-to-br from-primary/10 to-accent/10 py-16">
        <div className="container text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our Products
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Browse our premium collection of bubble tents and event hire products
          </p>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-8 border-b">
        <div className="container">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              <Button
                variant={selectedCategory === null ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(null)}
              >
                All Categories
              </Button>
              {categories?.map((category) => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category.id)}
                >
                  {category.name}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <div className="container">
          {displayProducts && displayProducts.length > 0 ? (
            <>
              <div className="mb-6">
                <p className="text-muted-foreground">
                  Showing {displayProducts.length} product{displayProducts.length !== 1 ? 's' : ''}
                </p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {displayProducts.map((product) => {
                  const images = parseImages(product.images);
                  const mainImage = images[0] || "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=800&h=600&fit=crop";

                  return (
                    <Link key={product.id} href={`/products/${product.slug}`}>
                      <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer h-full">
                        <div className="aspect-[4/3] overflow-hidden">
                          <img
                            src={mainImage}
                            alt={product.name}
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <CardContent className="p-6">
                          <h3 className="text-xl font-bold text-foreground mb-2">
                            {product.name}
                          </h3>
                          <p className="text-muted-foreground mb-4 line-clamp-2">
                            {product.description}
                          </p>
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm text-muted-foreground">From</p>
                              <p className="text-2xl font-bold text-primary">
                                {formatPrice(product.basePrice)}
                              </p>
                            </div>
                            <Button size="sm">
                              View Details
                              <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground mb-4">
                {searchQuery.length > 2 
                  ? `No products found matching "${searchQuery}"`
                  : "No products available"}
              </p>
              {searchQuery.length > 2 && (
                <Button onClick={() => setSearchQuery("")} variant="outline">
                  Clear Search
                </Button>
              )}
            </div>
          )}
        </div>
      </section>

      {/* AI Recommendations */}
      <section className="py-16 bg-background">
        <div className="container">
          <AIRecommendations />
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-muted/30">
        <div className="container text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Can't Find What You're Looking For?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Get in touch with our team and we'll help you find the perfect solution for your event
          </p>
          <Link href="/contact">
            <Button size="lg">Contact Us</Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
