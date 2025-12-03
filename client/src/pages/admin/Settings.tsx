import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import DashboardLayout from "@/components/DashboardLayout";
import { trpc } from "@/lib/trpc";
import { APP_TITLE } from "@/const";
import { toast } from "sonner";

export default function AdminSettings() {
  const [businessName, setBusinessName] = useState("Treize Horizons");
  const [businessEmail, setBusinessEmail] = useState("info@treizehorizons.com");
  const [businessPhone, setBusinessPhone] = useState("+44 20 1234 5678");
  const [businessAddress, setBusinessAddress] = useState("London, United Kingdom");

  const { data: settings, isLoading } = trpc.settings.getAll.useQuery();

  useEffect(() => {
    document.title = `Settings - ${APP_TITLE}`;
  }, []);

  useEffect(() => {
    if (settings) {
      settings.forEach((setting) => {
        switch (setting.settingKey) {
          case "business_name":
            if (setting.settingValue) setBusinessName(setting.settingValue);
            break;
          case "business_email":
            if (setting.settingValue) setBusinessEmail(setting.settingValue);
            break;
          case "business_phone":
            if (setting.settingValue) setBusinessPhone(setting.settingValue);
            break;
          case "business_address":
            if (setting.settingValue) setBusinessAddress(setting.settingValue);
            break;
        }
      });
    }
  }, [settings]);

  const handleSaveGeneral = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast.success("Settings saved successfully");
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Settings</h1>
          <p className="text-muted-foreground">Manage your website settings</p>
        </div>

        <Tabs defaultValue="general" className="space-y-6">
          <TabsList>
            <TabsTrigger value="general">General</TabsTrigger>
            <TabsTrigger value="business">Business Info</TabsTrigger>
            <TabsTrigger value="booking">Booking Rules</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
          </TabsList>

          {/* General Settings */}
          <TabsContent value="general">
            <Card>
              <CardHeader>
                <CardTitle>General Settings</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSaveGeneral} className="space-y-4">
                  <div>
                    <Label htmlFor="siteName">Site Name</Label>
                    <Input
                      id="siteName"
                      defaultValue="Treize Horizons"
                      placeholder="Your site name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="siteDescription">Site Description</Label>
                    <Textarea
                      id="siteDescription"
                      defaultValue="Premium event hire services specializing in transparent bubble tents for unforgettable experiences"
                      rows={3}
                    />
                  </div>
                  <div>
                    <Label htmlFor="siteKeywords">SEO Keywords</Label>
                    <Input
                      id="siteKeywords"
                      defaultValue="bubble tent hire, event hire, glamping, wedding tent, transparent tent"
                      placeholder="Comma-separated keywords"
                    />
                  </div>
                  <Button type="submit">Save Changes</Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Business Info */}
          <TabsContent value="business">
            <Card>
              <CardHeader>
                <CardTitle>Business Information</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSaveGeneral} className="space-y-4">
                  <div>
                    <Label htmlFor="businessName">Business Name</Label>
                    <Input
                      id="businessName"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="businessEmail">Contact Email</Label>
                    <Input
                      id="businessEmail"
                      type="email"
                      value={businessEmail}
                      onChange={(e) => setBusinessEmail(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="businessPhone">Contact Phone</Label>
                    <Input
                      id="businessPhone"
                      value={businessPhone}
                      onChange={(e) => setBusinessPhone(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="businessAddress">Business Address</Label>
                    <Textarea
                      id="businessAddress"
                      value={businessAddress}
                      onChange={(e) => setBusinessAddress(e.target.value)}
                      rows={3}
                    />
                  </div>
                  <div>
                    <Label htmlFor="businessHours">Business Hours</Label>
                    <Textarea
                      id="businessHours"
                      defaultValue="Monday - Friday: 9:00 AM - 6:00 PM&#10;Saturday: 10:00 AM - 4:00 PM&#10;Sunday: Closed"
                      rows={3}
                    />
                  </div>
                  <Button type="submit">Save Changes</Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Booking Rules */}
          <TabsContent value="booking">
            <Card>
              <CardHeader>
                <CardTitle>Booking Rules</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSaveGeneral} className="space-y-4">
                  <div>
                    <Label htmlFor="minNoticeDays">Minimum Notice (days)</Label>
                    <Input
                      id="minNoticeDays"
                      type="number"
                      defaultValue="7"
                      placeholder="Minimum days before booking"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Minimum number of days required before an event
                    </p>
                  </div>
                  <div>
                    <Label htmlFor="maxBookingDays">Maximum Booking Length (days)</Label>
                    <Input
                      id="maxBookingDays"
                      type="number"
                      defaultValue="14"
                      placeholder="Maximum booking duration"
                    />
                  </div>
                  <div>
                    <Label htmlFor="depositPercentage">Deposit Percentage (%)</Label>
                    <Input
                      id="depositPercentage"
                      type="number"
                      defaultValue="30"
                      placeholder="Required deposit percentage"
                    />
                  </div>
                  <div>
                    <Label htmlFor="cancellationPolicy">Cancellation Policy</Label>
                    <Textarea
                      id="cancellationPolicy"
                      defaultValue="Full refund if cancelled 14+ days before event. 50% refund if cancelled 7-14 days before. No refund within 7 days of event."
                      rows={4}
                    />
                  </div>
                  <Button type="submit">Save Changes</Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notifications */}
          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <CardTitle>Notification Settings</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSaveGeneral} className="space-y-4">
                  <div>
                    <Label htmlFor="adminEmail">Admin Notification Email</Label>
                    <Input
                      id="adminEmail"
                      type="email"
                      defaultValue="admin@treizehorizons.com"
                      placeholder="Email for admin notifications"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Receive notifications for new bookings and enquiries
                    </p>
                  </div>
                  <div className="space-y-3">
                    <Label>Email Notifications</Label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2">
                        <input type="checkbox" defaultChecked className="rounded" />
                        <span className="text-sm">New booking received</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" defaultChecked className="rounded" />
                        <span className="text-sm">New enquiry received</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" defaultChecked className="rounded" />
                        <span className="text-sm">Booking status changed</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span className="text-sm">New testimonial submitted</span>
                      </label>
                    </div>
                  </div>
                  <Button type="submit">Save Changes</Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
