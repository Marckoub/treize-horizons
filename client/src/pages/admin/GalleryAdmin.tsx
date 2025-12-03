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
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Trash2, Eye, EyeOff } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import { trpc } from "@/lib/trpc";
import { APP_TITLE } from "@/const";
import { toast } from "sonner";

export default function AdminGallery() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const { data: images, isLoading, refetch } = trpc.gallery.getAll.useQuery();
  
  const createImage = trpc.gallery.create.useMutation({
    onSuccess: () => {
      toast.success("Image added successfully");
      setIsDialogOpen(false);
      refetch();
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to add image");
    },
  });

  const updateImage = trpc.gallery.update.useMutation({
    onSuccess: () => {
      toast.success("Image updated successfully");
      refetch();
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to update image");
    },
  });

  const deleteImage = trpc.gallery.delete.useMutation({
    onSuccess: () => {
      toast.success("Image deleted successfully");
      refetch();
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to delete image");
    },
  });

  useEffect(() => {
    document.title = `Gallery Management - ${APP_TITLE}`;
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const data = {
      imageUrl: formData.get("imageUrl") as string,
      title: formData.get("title") as string || undefined,
      description: formData.get("description") as string || undefined,
      isVisible: formData.get("isVisible") === "true",
    };

    createImage.mutate(data);
  };

  const handleToggleVisibility = (id: number, isVisible: boolean) => {
    updateImage.mutate({ id, isVisible: !isVisible });
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this image?")) {
      deleteImage.mutate({ id });
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Gallery Management</h1>
            <p className="text-muted-foreground">Manage gallery images</p>
          </div>
          <Button onClick={() => setIsDialogOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add Image
          </Button>
        </div>

        {/* Gallery Grid */}
        <Card>
          <CardHeader>
            <CardTitle>{images?.length || 0} Images</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="text-center py-8 text-muted-foreground">Loading images...</div>
            ) : images && images.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {images.map((image) => (
                  <div key={image.id} className="relative group">
                    <div className="aspect-video rounded-lg overflow-hidden bg-muted">
                      <img
                        src={image.imageUrl}
                        alt={image.title || "Gallery image"}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => handleToggleVisibility(image.id, image.isVisible)}
                      >
                        {image.isVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleDelete(image.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="mt-2">
                      <h3 className="font-medium">{image.title || "Untitled"}</h3>
                      {image.description && (
                        <p className="text-sm text-muted-foreground line-clamp-2">{image.description}</p>
                      )}
                      <div className="mt-1">
                        <span className={`text-xs px-2 py-1 rounded ${image.isVisible ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                          {image.isVisible ? "Visible" : "Hidden"}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No images found</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Add Image Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Add New Image</DialogTitle>
              <DialogDescription>
                Add a new image to the gallery
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="imageUrl">Image URL *</Label>
                  <Input 
                    id="imageUrl" 
                    name="imageUrl" 
                    placeholder="https://example.com/image.jpg"
                    required 
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Enter the full URL of the image
                  </p>
                </div>
                <div>
                  <Label htmlFor="title">Title</Label>
                  <Input id="title" name="title" placeholder="Image title" />
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Input id="description" name="description" placeholder="Brief description" />
                </div>
                <div>
                  <Label htmlFor="isVisible">Visibility</Label>
                  <Select name="isVisible" defaultValue="true">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="true">Visible</SelectItem>
                      <SelectItem value="false">Hidden</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter className="mt-6">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={createImage.isPending}>
                  Add Image
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}
