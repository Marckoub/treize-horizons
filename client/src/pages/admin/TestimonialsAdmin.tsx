import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Search, Check, X, Eye, EyeOff } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import { trpc } from "@/lib/trpc";
import { APP_TITLE } from "@/const";
import { toast } from "sonner";

export default function AdminTestimonials() {
  const [searchQuery, setSearchQuery] = useState("");

  const { data: testimonials, isLoading, refetch } = trpc.testimonials.getAll.useQuery();
  
  const updateTestimonial = trpc.testimonials.update.useMutation({
    onSuccess: () => {
      toast.success("Testimonial updated successfully");
      refetch();
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to update testimonial");
    },
  });

  const deleteTestimonial = trpc.testimonials.delete.useMutation({
    onSuccess: () => {
      toast.success("Testimonial deleted successfully");
      refetch();
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to delete testimonial");
    },
  });

  useEffect(() => {
    document.title = `Testimonials Management - ${APP_TITLE}`;
  }, []);

  const filteredTestimonials = testimonials?.filter((testimonial) => {
    return searchQuery === "" || 
      testimonial.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      testimonial.comment.toLowerCase().includes(searchQuery.toLowerCase());
  }) || [];

  const handleApprove = (id: number) => {
    updateTestimonial.mutate({ id, isApproved: true, isVisible: true });
  };

  const handleReject = (id: number) => {
    updateTestimonial.mutate({ id, isApproved: false, isVisible: false });
  };

  const handleToggleVisibility = (id: number, isVisible: boolean) => {
    updateTestimonial.mutate({ id, isVisible: !isVisible });
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this testimonial?")) {
      deleteTestimonial.mutate({ id });
    }
  };

  const pendingCount = testimonials?.filter(t => !t.isApproved).length || 0;
  const approvedCount = testimonials?.filter(t => t.isApproved).length || 0;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Testimonials Management</h1>
          <p className="text-muted-foreground">Review and manage customer testimonials</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="text-2xl font-bold">{testimonials?.length || 0}</div>
              <p className="text-sm text-muted-foreground">Total Testimonials</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="text-2xl font-bold text-orange-600">{pendingCount}</div>
              <p className="text-sm text-muted-foreground">Pending Review</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="text-2xl font-bold text-green-600">{approvedCount}</div>
              <p className="text-sm text-muted-foreground">Approved</p>
            </CardContent>
          </Card>
        </div>

        {/* Search */}
        <Card>
          <CardContent className="p-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search testimonials..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        {/* Testimonials Table */}
        <Card>
          <CardHeader>
            <CardTitle>{filteredTestimonials.length} Testimonials</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="text-center py-8 text-muted-foreground">Loading testimonials...</div>
            ) : filteredTestimonials.length > 0 ? (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Customer</TableHead>
                      <TableHead>Content</TableHead>
                      <TableHead>Rating</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredTestimonials.map((testimonial) => (
                      <TableRow key={testimonial.id}>
                        <TableCell className="font-medium">{testimonial.customerName}</TableCell>
                        <TableCell className="max-w-md">
                          <p className="line-clamp-2 text-sm">{testimonial.comment}</p>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <span className="text-yellow-500">★</span>
                            <span className="font-medium">{testimonial.rating}/5</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-col gap-1">
                            <Badge className={testimonial.isApproved ? "bg-green-100 text-green-800" : "bg-orange-100 text-orange-800"}>
                              {testimonial.isApproved ? "Approved" : "Pending"}
                            </Badge>
                            {testimonial.isVisible && (
                              <Badge variant="outline" className="text-xs">Visible</Badge>
                            )}
                          </div>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {new Date(testimonial.createdAt).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            {!testimonial.isApproved && (
                              <>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleApprove(testimonial.id)}
                                  title="Approve"
                                >
                                  <Check className="h-4 w-4 text-green-600" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleReject(testimonial.id)}
                                  title="Reject"
                                >
                                  <X className="h-4 w-4 text-red-600" />
                                </Button>
                              </>
                            )}
                            {testimonial.isApproved && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleToggleVisibility(testimonial.id, testimonial.isVisible)}
                                title={testimonial.isVisible ? "Hide" : "Show"}
                              >
                                {testimonial.isVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                              </Button>
                            )}
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDelete(testimonial.id)}
                              title="Delete"
                            >
                              <X className="h-4 w-4 text-destructive" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No testimonials found</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
