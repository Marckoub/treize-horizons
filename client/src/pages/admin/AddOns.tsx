import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Edit, Trash2, Eye, EyeOff } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import { trpc } from "@/lib/trpc";
import { APP_TITLE } from "@/const";
import { toast } from "sonner";

export default function AdminAddOns() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingAddOn, setEditingAddOn] = useState<any>(null);

  const { data: addOns, isLoading, refetch } = trpc.addOns.getAll.useQuery();
  
  const createAddOn = trpc.addOns.create.useMutation({
    onSuccess: () => {
      toast.success("Add-on created successfully");
      setIsDialogOpen(false);
      refetch();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to create add-on");
    },
  });

  const updateAddOn = trpc.addOns.update.useMutation({
    onSuccess: () => {
      toast.success("Add-on updated successfully");
      setIsDialogOpen(false);
      setEditingAddOn(null);
      refetch();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to update add-on");
    },
  });

  const deleteAddOn = trpc.addOns.delete.useMutation({
    onSuccess: () => {
      toast.success("Add-on deleted successfully");
      refetch();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to delete add-on");
    },
  });

  useEffect(() => {
    document.title = `Add-ons Management - ${APP_TITLE}`;
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const data = {
      name: formData.get("name") as string,
      description: formData.get("description") as string || undefined,
      price: Math.round(parseFloat(formData.get("price") as string) * 100),
      isActive: formData.get("isActive") === "true",
    };

    if (editingAddOn) {
      updateAddOn.mutate({ id: editingAddOn.id, ...data });
    } else {
      createAddOn.mutate(data);
    }
  };

  const handleEdit = (addOn: any) => {
    setEditingAddOn(addOn);
    setIsDialogOpen(true);
  };

  const handleDelete = (addOnId: number) => {
    if (confirm("Are you sure you want to delete this add-on?")) {
      deleteAddOn.mutate({ id: addOnId });
    }
  };

  const handleToggleActive = (addOnId: number, isActive: boolean) => {
    updateAddOn.mutate({ id: addOnId, isActive: !isActive });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Add-ons Management</h1>
            <p className="text-muted-foreground">Manage optional extras for bookings</p>
          </div>
          <Button onClick={() => { setEditingAddOn(null); setIsDialogOpen(true); }}>
            <Plus className="mr-2 h-4 w-4" />
            Add Add-on
          </Button>
        </div>

        {/* Add-ons Table */}
        <Card>
          <CardHeader>
            <CardTitle>{addOns?.length || 0} Add-ons</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="text-center py-8 text-muted-foreground">Loading add-ons...</div>
            ) : addOns && addOns.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {addOns.map((addOn) => (
                    <TableRow key={addOn.id}>
                      <TableCell className="font-medium">{addOn.name}</TableCell>
                      <TableCell className="max-w-xs">
                        <p className="line-clamp-2 text-sm">{addOn.description || "-"}</p>
                      </TableCell>
                      <TableCell className="font-medium">£{(addOn.price / 100).toFixed(2)}</TableCell>
                      <TableCell>
                        <Badge className={addOn.isActive ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"}>
                          {addOn.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleToggleActive(addOn.id, addOn.isActive)}
                          >
                            {addOn.isActive ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleEdit(addOn)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleDelete(addOn.id)}>
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No add-ons found</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Add/Edit Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>{editingAddOn ? "Edit Add-on" : "Add New Add-on"}</DialogTitle>
              <DialogDescription>
                {editingAddOn ? "Update add-on details" : "Create a new optional extra"}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name">Add-on Name *</Label>
                  <Input id="name" name="name" defaultValue={editingAddOn?.name} required />
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" name="description" defaultValue={editingAddOn?.description || ""} rows={3} />
                </div>
                <div>
                  <Label htmlFor="price">Price (£) *</Label>
                  <Input 
                    id="price" 
                    name="price" 
                    type="number" 
                    step="0.01" 
                    defaultValue={editingAddOn ? (editingAddOn.price / 100).toFixed(2) : ""} 
                    required 
                  />
                </div>
                <div>
                  <Label htmlFor="isActive">Status</Label>
                  <Select name="isActive" defaultValue={editingAddOn?.isActive?.toString() || "true"}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="true">Active</SelectItem>
                      <SelectItem value="false">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter className="mt-6">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={createAddOn.isPending || updateAddOn.isPending}>
                  {editingAddOn ? "Update Add-on" : "Create Add-on"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}
