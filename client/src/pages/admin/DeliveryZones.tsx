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

export default function AdminDeliveryZones() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingZone, setEditingZone] = useState<any>(null);

  const { data: zones, isLoading, refetch } = trpc.deliveryZones.getAll.useQuery();
  
  const createZone = trpc.deliveryZones.create.useMutation({
    onSuccess: () => {
      toast.success("Delivery zone created successfully");
      setIsDialogOpen(false);
      refetch();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to create delivery zone");
    },
  });

  const updateZone = trpc.deliveryZones.update.useMutation({
    onSuccess: () => {
      toast.success("Delivery zone updated successfully");
      setIsDialogOpen(false);
      setEditingZone(null);
      refetch();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to update delivery zone");
    },
  });

  const deleteZone = trpc.deliveryZones.delete.useMutation({
    onSuccess: () => {
      toast.success("Delivery zone deleted successfully");
      refetch();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to delete delivery zone");
    },
  });

  useEffect(() => {
    document.title = `Delivery Zones Management - ${APP_TITLE}`;
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const data = {
      name: formData.get("name") as string,
      postcodePrefix: formData.get("postcodePrefix") as string,
      deliveryFee: Math.round(parseFloat(formData.get("deliveryFee") as string) * 100),
      isActive: formData.get("isActive") === "true",
    };

    if (editingZone) {
      updateZone.mutate({ id: editingZone.id, ...data });
    } else {
      createZone.mutate(data);
    }
  };

  const handleEdit = (zone: any) => {
    setEditingZone(zone);
    setIsDialogOpen(true);
  };

  const handleDelete = (zoneId: number) => {
    if (confirm("Are you sure you want to delete this delivery zone?")) {
      deleteZone.mutate({ id: zoneId });
    }
  };

  const handleToggleActive = (zoneId: number, isActive: boolean) => {
    updateZone.mutate({ id: zoneId, isActive: !isActive });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Delivery Zones Management</h1>
            <p className="text-muted-foreground">Manage delivery areas and fees</p>
          </div>
          <Button onClick={() => { setEditingZone(null); setIsDialogOpen(true); }}>
            <Plus className="mr-2 h-4 w-4" />
            Add Zone
          </Button>
        </div>

        {/* Zones Table */}
        <Card>
          <CardHeader>
            <CardTitle>{zones?.length || 0} Delivery Zones</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="text-center py-8 text-muted-foreground">Loading zones...</div>
            ) : zones && zones.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Zone Name</TableHead>
                    <TableHead>Postcode Prefix</TableHead>
                    <TableHead>Delivery Fee</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {zones.map((zone) => (
                    <TableRow key={zone.id}>
                      <TableCell className="font-medium">{zone.name}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{zone.postcodePrefix}</Badge>
                      </TableCell>
                      <TableCell className="font-medium">
                        {zone.deliveryFee === 0 ? "FREE" : `£${(zone.deliveryFee / 100).toFixed(2)}`}
                      </TableCell>
                      <TableCell>
                        <Badge className={zone.isActive ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"}>
                          {zone.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleToggleActive(zone.id, zone.isActive)}
                          >
                            {zone.isActive ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleEdit(zone)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleDelete(zone.id)}>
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
                <p className="text-muted-foreground">No delivery zones found</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Add/Edit Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>{editingZone ? "Edit Delivery Zone" : "Add New Delivery Zone"}</DialogTitle>
              <DialogDescription>
                {editingZone ? "Update zone details" : "Create a new delivery zone"}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name">Zone Name *</Label>
                  <Input 
                    id="name" 
                    name="name" 
                    defaultValue={editingZone?.name} 
                    placeholder="e.g., Central London"
                    required 
                  />
                </div>
                <div>
                  <Label htmlFor="postcodePrefix">Postcode Prefix *</Label>
                  <Input 
                    id="postcodePrefix" 
                    name="postcodePrefix" 
                    defaultValue={editingZone?.postcodePrefix} 
                    placeholder="e.g., SW, W1, EC"
                    required 
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Enter postcode prefix (e.g., SW for all SW postcodes)
                  </p>
                </div>
                <div>
                  <Label htmlFor="deliveryFee">Delivery Fee (£) *</Label>
                  <Input 
                    id="deliveryFee" 
                    name="deliveryFee" 
                    type="number" 
                    step="0.01" 
                    defaultValue={editingZone ? (editingZone.deliveryFee / 100).toFixed(2) : ""} 
                    required 
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Enter 0 for free delivery
                  </p>
                </div>
                <div>
                  <Label htmlFor="isActive">Status</Label>
                  <Select name="isActive" defaultValue={editingZone?.isActive?.toString() || "true"}>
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
                <Button type="submit" disabled={createZone.isPending || updateZone.isPending}>
                  {editingZone ? "Update Zone" : "Create Zone"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}
