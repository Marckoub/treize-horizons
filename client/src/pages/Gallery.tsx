import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { trpc } from "@/lib/trpc";
import { APP_TITLE } from "@/const";

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const { data: images, isLoading } = trpc.gallery.getVisible.useQuery();

  useEffect(() => {
    document.title = `Gallery - ${APP_TITLE}`;
  }, []);

  const handleImageClick = (index: number) => {
    setSelectedImage(index);
  };

  const handleClose = () => {
    setSelectedImage(null);
  };

  const handlePrevious = () => {
    if (selectedImage !== null && images) {
      setSelectedImage((selectedImage - 1 + images.length) % images.length);
    }
  };

  const handleNext = () => {
    if (selectedImage !== null && images) {
      setSelectedImage((selectedImage + 1) % images.length);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Header */}
      <section className="bg-gradient-to-br from-primary/10 to-accent/10 py-16">
        <div className="container text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Gallery
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our stunning collection of event setups and installations
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16">
        <div className="container">
          {isLoading ? (
            <div className="text-center text-muted-foreground">Loading gallery...</div>
          ) : images && images.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {images.map((image, index) => (
                <Card
                  key={image.id}
                  className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => handleImageClick(index)}
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={image.imageUrl}
                      alt={image.title || "Gallery image"}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  {(image.title || image.eventType) && (
                    <div className="p-4">
                      {image.title && (
                        <h3 className="font-semibold text-foreground">{image.title}</h3>
                      )}
                      {image.eventType && (
                        <p className="text-sm text-muted-foreground">{image.eventType}</p>
                      )}
                    </div>
                  )}
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground">No images available yet</p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage !== null && images && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={handleClose}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors"
            onClick={handleClose}
          >
            <X className="h-8 w-8" />
          </button>

          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition-colors text-4xl"
            onClick={(e) => {
              e.stopPropagation();
              handlePrevious();
            }}
          >
            ‹
          </button>

          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition-colors text-4xl"
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
          >
            ›
          </button>

          <div className="max-w-6xl max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
            <img
              src={images[selectedImage].imageUrl}
              alt={images[selectedImage].title || "Gallery image"}
              className="max-w-full max-h-[80vh] object-contain"
            />
            {(images[selectedImage].title || images[selectedImage].description) && (
              <div className="mt-4 text-center text-white">
                {images[selectedImage].title && (
                  <h3 className="text-xl font-semibold mb-2">{images[selectedImage].title}</h3>
                )}
                {images[selectedImage].description && (
                  <p className="text-gray-300">{images[selectedImage].description}</p>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
