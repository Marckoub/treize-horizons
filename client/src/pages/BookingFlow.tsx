import { useState, useEffect } from "react";
import { useLocation, useRoute, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import BookingCalendar from "@/components/BookingCalendar";
import { trpc } from "@/lib/trpc";
import { APP_TITLE } from "@/const";
import { ArrowLeft, ArrowRight, Check, Calendar, Package, MapPin, User, Mail, Phone, MessageSquare, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface BookingData {
  productId: number;
  productName: string;
  productPrice: number;
  startDate: Date | null;
  endDate: Date | null;
  selectedAddOns: number[];
  deliveryZoneId: number | null;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  eventType: string;
  guestCount: string;
  specialRequests: string;
}

export default function BookingFlow() {
  const [, params] = useRoute("/booking/:productSlug");
  const [location, navigate] = useLocation();
  const [currentStep, setCurrentStep] = useState(1);
  const [bookingData, setBookingData] = useState<BookingData>({
    productId: 0,
    productName: "",
    productPrice: 0,
    startDate: null,
    endDate: null,
    selectedAddOns: [],
    deliveryZoneId: null,
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    eventType: "",
    guestCount: "",
    specialRequests: "",
  });

  const { data: product, isLoading: productLoading } = trpc.products.getBySlug.useQuery(
    { slug: params?.productSlug || "" },
    { enabled: !!params?.productSlug }
  );

  const { data: addOns } = trpc.addOns.getActive.useQuery();
  const { data: deliveryZones } = trpc.deliveryZones.getActive.useQuery();

  const createBookingMutation = trpc.bookings.create.useMutation({
    onSuccess: () => {
      toast.success("Booking request submitted successfully!");
      setCurrentStep(5); // Move to confirmation step
    },
    onError: (error) => {
      toast.error("Failed to submit booking: " + error.message);
    },
  });

  useEffect(() => {
    document.title = `Book Now - ${APP_TITLE}`;
    if (product) {
      setBookingData((prev) => ({
        ...prev,
        productId: product.id,
        productName: product.name,
        productPrice: product.basePrice,
      }));
    }
  }, [product]);

  const steps = [
    { number: 1, title: "Select Dates", icon: Calendar },
    { number: 2, title: "Add-ons", icon: Package },
    { number: 3, title: "Delivery", icon: MapPin },
    { number: 4, title: "Your Details", icon: User },
    { number: 5, title: "Confirmation", icon: Check },
  ];

  const calculateTotal = () => {
    if (!bookingData.startDate || !bookingData.endDate) return 0;

    const days = Math.ceil(
      (bookingData.endDate.getTime() - bookingData.startDate.getTime()) / (1000 * 60 * 60 * 24)
    ) + 1;

    let total = bookingData.productPrice * days;

    // Add-ons
    if (addOns) {
      bookingData.selectedAddOns.forEach((addOnId) => {
        const addOn = addOns.find((a) => a.id === addOnId);
        if (addOn) {
          total += addOn.price;
        }
      });
    }

    // Delivery fee
    if (deliveryZones && bookingData.deliveryZoneId) {
      const zone = deliveryZones.find((z) => z.id === bookingData.deliveryZoneId);
      if (zone) {
        total += zone.deliveryFee;
      }
    }

    return total;
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return bookingData.startDate && bookingData.endDate;
      case 2:
        return true; // Add-ons are optional
      case 3:
        return bookingData.deliveryZoneId !== null;
      case 4:
        return (
          bookingData.customerName &&
          bookingData.customerEmail &&
          bookingData.customerPhone &&
          bookingData.eventType
        );
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (canProceed()) {
      setCurrentStep((prev) => Math.min(prev + 1, 5));
    } else {
      toast.error("Please complete all required fields");
    }
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = () => {
    if (!bookingData.startDate || !bookingData.endDate || !bookingData.deliveryZoneId) {
      toast.error("Missing required booking information");
      return;
    }

    createBookingMutation.mutate({
      productId: bookingData.productId,
      startDate: bookingData.startDate,
      endDate: bookingData.endDate,
      deliveryZoneId: bookingData.deliveryZoneId,
      addOnIds: bookingData.selectedAddOns,
      customerName: bookingData.customerName,
      customerEmail: bookingData.customerEmail,
      customerPhone: bookingData.customerPhone,
      eventType: bookingData.eventType,
      guestCount: bookingData.guestCount ? parseInt(bookingData.guestCount) : undefined,
      specialRequests: bookingData.specialRequests || undefined,
      totalPrice: calculateTotal(),
    });
  };

  if (productLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
            <Link href="/products">
              <Button>Browse Products</Button>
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

      {/* Header */}
      <section className="bg-gradient-to-br from-primary/10 to-accent/10 py-8">
        <div className="container">
          <div className="flex items-center gap-4 mb-6">
            <Link href={`/products/${product.slug}`}>
              <Button variant="ghost" size="sm">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Product
              </Button>
            </Link>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Book {product.name}
          </h1>
          <p className="text-muted-foreground">
            Complete your booking in a few simple steps
          </p>
        </div>
      </section>

      {/* Progress Steps */}
      <section className="py-6 border-b bg-background sticky top-0 z-10">
        <div className="container">
          <div className="flex items-center justify-between max-w-4xl mx-auto">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = currentStep === step.number;
              const isCompleted = currentStep > step.number;

              return (
                <div key={step.number} className="flex items-center flex-1">
                  <div className="flex flex-col items-center flex-1">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                        isCompleted
                          ? "bg-primary text-primary-foreground"
                          : isActive
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {isCompleted ? (
                        <Check className="h-5 w-5" />
                      ) : (
                        <Icon className="h-5 w-5" />
                      )}
                    </div>
                    <span
                      className={`text-xs md:text-sm font-medium ${
                        isActive ? "text-foreground" : "text-muted-foreground"
                      }`}
                    >
                      {step.title}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={`h-0.5 flex-1 mx-2 ${
                        isCompleted ? "bg-primary" : "bg-muted"
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 flex-1">
        <div className="container max-w-6xl">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Booking Steps */}
            <div className="lg:col-span-2 space-y-6">
              {/* Step 1: Select Dates */}
              {currentStep === 1 && (
                <BookingCalendar
                  productId={product.id}
                  selectedDates={
                    bookingData.startDate && bookingData.endDate
                      ? { startDate: bookingData.startDate, endDate: bookingData.endDate }
                      : null
                  }
                  onDateSelect={(dates) => {
                    setBookingData((prev) => ({
                      ...prev,
                      startDate: dates?.startDate || null,
                      endDate: dates?.endDate || null,
                    }));
                  }}
                />
              )}

              {/* Step 2: Add-ons */}
              {currentStep === 2 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Package className="h-5 w-5" />
                      Select Add-ons (Optional)
                    </CardTitle>
                    <CardDescription>
                      Enhance your experience with our premium add-ons
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {addOns && addOns.length > 0 ? (
                      <div className="grid md:grid-cols-2 gap-4">
                        {addOns.map((addOn) => {
                          const isSelected = bookingData.selectedAddOns.includes(addOn.id);
                          return (
                            <Card
                              key={addOn.id}
                              className={`cursor-pointer transition-all ${
                                isSelected ? "ring-2 ring-primary" : ""
                              }`}
                              onClick={() => {
                                setBookingData((prev) => ({
                                  ...prev,
                                  selectedAddOns: isSelected
                                    ? prev.selectedAddOns.filter((id) => id !== addOn.id)
                                    : [...prev.selectedAddOns, addOn.id],
                                }));
                              }}
                            >
                              <CardContent className="p-4">
                                <div className="flex items-start justify-between mb-2">
                                  <h4 className="font-semibold">{addOn.name}</h4>
                                  {isSelected && (
                                    <Badge variant="default">
                                      <Check className="h-3 w-3 mr-1" />
                                      Selected
                                    </Badge>
                                  )}
                                </div>
                                <p className="text-sm text-muted-foreground mb-3">
                                  {addOn.description}
                                </p>
                                <p className="text-lg font-bold text-primary">
                                  £{(addOn.price / 100).toFixed(2)}
                                </p>
                              </CardContent>
                            </Card>
                          );
                        })}
                      </div>
                    ) : (
                      <p className="text-muted-foreground text-center py-8">
                        No add-ons available at the moment
                      </p>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* Step 3: Delivery Zone */}
              {currentStep === 3 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MapPin className="h-5 w-5" />
                      Select Delivery Zone
                    </CardTitle>
                    <CardDescription>
                      Choose your delivery location for accurate pricing
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {deliveryZones && deliveryZones.length > 0 ? (
                      <div className="space-y-3">
                        {deliveryZones.map((zone) => {
                          const isSelected = bookingData.deliveryZoneId === zone.id;
                          return (
                            <Card
                              key={zone.id}
                              className={`cursor-pointer transition-all ${
                                isSelected ? "ring-2 ring-primary" : ""
                              }`}
                              onClick={() => {
                                setBookingData((prev) => ({
                                  ...prev,
                                  deliveryZoneId: zone.id,
                                }));
                              }}
                            >
                              <CardContent className="p-4">
                                <div className="flex items-center justify-between">
                                <div>
                                  <h4 className="font-semibold mb-1">{zone.name}</h4>
                                  <p className="text-sm text-muted-foreground">
                                    Postcode prefix: {zone.postcodePrefix}
                                  </p>
                                </div>
                                  <div className="text-right">
                                    <p className="text-lg font-bold text-primary">
                                      £{(zone.deliveryFee / 100).toFixed(2)}
                                    </p>
                                    {isSelected && (
                                      <Badge variant="default" className="mt-1">
                                        <Check className="h-3 w-3 mr-1" />
                                        Selected
                                      </Badge>
                                    )}
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          );
                        })}
                      </div>
                    ) : (
                      <p className="text-muted-foreground text-center py-8">
                        No delivery zones available
                      </p>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* Step 4: Customer Details */}
              {currentStep === 4 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <User className="h-5 w-5" />
                      Your Details
                    </CardTitle>
                    <CardDescription>
                      Please provide your contact information and event details
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="customerName">
                          Full Name <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="customerName"
                          value={bookingData.customerName}
                          onChange={(e) =>
                            setBookingData((prev) => ({
                              ...prev,
                              customerName: e.target.value,
                            }))
                          }
                          placeholder="John Doe"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="customerEmail">
                          Email <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="customerEmail"
                          type="email"
                          value={bookingData.customerEmail}
                          onChange={(e) =>
                            setBookingData((prev) => ({
                              ...prev,
                              customerEmail: e.target.value,
                            }))
                          }
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="customerPhone">
                          Phone <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="customerPhone"
                          type="tel"
                          value={bookingData.customerPhone}
                          onChange={(e) =>
                            setBookingData((prev) => ({
                              ...prev,
                              customerPhone: e.target.value,
                            }))
                          }
                          placeholder="+44 7XXX XXXXXX"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="eventType">
                          Event Type <span className="text-destructive">*</span>
                        </Label>
                        <Select
                          value={bookingData.eventType}
                          onValueChange={(value) =>
                            setBookingData((prev) => ({
                              ...prev,
                              eventType: value,
                            }))
                          }
                        >
                          <SelectTrigger id="eventType">
                            <SelectValue placeholder="Select event type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="wedding">Wedding</SelectItem>
                            <SelectItem value="corporate">Corporate Event</SelectItem>
                            <SelectItem value="birthday">Birthday Party</SelectItem>
                            <SelectItem value="glamping">Glamping</SelectItem>
                            <SelectItem value="festival">Festival</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="guestCount">Estimated Guest Count (Optional)</Label>
                      <Input
                        id="guestCount"
                        type="number"
                        value={bookingData.guestCount}
                        onChange={(e) =>
                          setBookingData((prev) => ({
                            ...prev,
                            guestCount: e.target.value,
                          }))
                        }
                        placeholder="50"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="specialRequests">
                        Special Requests (Optional)
                      </Label>
                      <Textarea
                        id="specialRequests"
                        value={bookingData.specialRequests}
                        onChange={(e) =>
                          setBookingData((prev) => ({
                            ...prev,
                            specialRequests: e.target.value,
                          }))
                        }
                        placeholder="Any special requirements or requests..."
                        rows={4}
                      />
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Step 5: Confirmation */}
              {currentStep === 5 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Check className="h-5 w-5 text-green-600" />
                      Booking Confirmed!
                    </CardTitle>
                    <CardDescription>
                      Your booking request has been submitted successfully
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-6 bg-green-50 dark:bg-green-950/20 rounded-lg text-center">
                      <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Check className="h-8 w-8 text-green-600 dark:text-green-400" />
                      </div>
                      <h3 className="text-xl font-bold mb-2">Thank You!</h3>
                      <p className="text-muted-foreground mb-4">
                        We've received your booking request and sent a confirmation email to{" "}
                        <strong>{bookingData.customerEmail}</strong>
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Our team will review your request and contact you within 24 hours to confirm
                        availability and finalize the details.
                      </p>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-semibold">What's Next?</h4>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li className="flex items-start gap-2">
                          <Mail className="h-4 w-4 mt-0.5 text-primary" />
                          <span>Check your email for booking confirmation and details</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <Phone className="h-4 w-4 mt-0.5 text-primary" />
                          <span>We'll call you to confirm and discuss any special requirements</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <MessageSquare className="h-4 w-4 mt-0.5 text-primary" />
                          <span>Feel free to contact us if you have any questions</span>
                        </li>
                      </ul>
                    </div>

                    <div className="flex gap-3">
                      <Link href="/" className="flex-1">
                        <Button variant="outline" className="w-full">
                          Back to Home
                        </Button>
                      </Link>
                      <Link href="/products" className="flex-1">
                        <Button className="w-full">Browse More Products</Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Navigation Buttons */}
              {currentStep < 5 && (
                <div className="flex gap-4">
                  {currentStep > 1 && (
                    <Button variant="outline" onClick={handleBack}>
                      <ArrowLeft className="mr-2 h-4 w-4" />
                      Back
                    </Button>
                  )}
                  {currentStep < 4 && (
                    <Button
                      onClick={handleNext}
                      disabled={!canProceed()}
                      className="ml-auto"
                    >
                      Continue
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  )}
                  {currentStep === 4 && (
                    <Button
                      onClick={handleSubmit}
                      disabled={!canProceed() || createBookingMutation.isPending}
                      className="ml-auto"
                    >
                      {createBookingMutation.isPending ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          Submit Booking
                          <Check className="ml-2 h-4 w-4" />
                        </>
                      )}
                    </Button>
                  )}
                </div>
              )}
            </div>

            {/* Right Column - Booking Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle>Booking Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">{product.name}</h4>
                    <p className="text-sm text-muted-foreground">{product.description}</p>
                  </div>

                  <Separator />

                  {bookingData.startDate && bookingData.endDate && (
                    <>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Dates:</span>
                          <span className="font-medium">
                            {bookingData.startDate.toLocaleDateString()} -{" "}
                            {bookingData.endDate.toLocaleDateString()}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Duration:</span>
                          <span className="font-medium">
                            {Math.ceil(
                              (bookingData.endDate.getTime() - bookingData.startDate.getTime()) /
                                (1000 * 60 * 60 * 24)
                            ) + 1}{" "}
                            days
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Product:</span>
                          <span className="font-medium">
                            £{(bookingData.productPrice / 100).toFixed(2)} × {Math.ceil(
                              (bookingData.endDate.getTime() - bookingData.startDate.getTime()) /
                                (1000 * 60 * 60 * 24)
                            ) + 1}
                          </span>
                        </div>
                      </div>
                      <Separator />
                    </>
                  )}

                  {bookingData.selectedAddOns.length > 0 && addOns && (
                    <>
                      <div className="space-y-2">
                        <h5 className="font-semibold text-sm">Add-ons:</h5>
                        {bookingData.selectedAddOns.map((addOnId) => {
                          const addOn = addOns.find((a) => a.id === addOnId);
                          if (!addOn) return null;
                          return (
                            <div key={addOn.id} className="flex justify-between text-sm">
                              <span className="text-muted-foreground">{addOn.name}</span>
                              <span className="font-medium">
                                £{(addOn.price / 100).toFixed(2)}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                      <Separator />
                    </>
                  )}

                  {bookingData.deliveryZoneId && deliveryZones && (
                    <>
                      <div className="space-y-2">
                        <h5 className="font-semibold text-sm">Delivery:</h5>
                        {(() => {
                          const zone = deliveryZones.find(
                            (z) => z.id === bookingData.deliveryZoneId
                          );
                          if (!zone) return null;
                          return (
                            <div className="flex justify-between text-sm">
                              <span className="text-muted-foreground">{zone.name}</span>
                              <span className="font-medium">
                                £{(zone.deliveryFee / 100).toFixed(2)}
                              </span>
                            </div>
                          );
                        })()}
                      </div>
                      <Separator />
                    </>
                  )}

                  <div className="flex justify-between items-center pt-2">
                    <span className="text-lg font-bold">Total:</span>
                    <span className="text-2xl font-bold text-primary">
                      £{(calculateTotal() / 100).toFixed(2)}
                    </span>
                  </div>

                  {currentStep < 5 && (
                    <p className="text-xs text-muted-foreground text-center">
                      Final price will be confirmed after review
                    </p>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
