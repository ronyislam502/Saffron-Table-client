"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogFooter
} from "../ui/dialog";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { SInput } from "@/components/forms/SInput";
import { STextarea } from "@/components/forms/STextarea";
import { SSelect } from "@/components/forms/SSelect";
import { useCreateFoodMutation, useUpdateFoodMutation } from "@/redux/api/foodApi";
import { useGetAllCategoriesQuery } from "@/redux/api/categoryApi";
import { toast } from "sonner";
import { Loader2, Upload, UtensilsCrossed, CheckCircle2 } from "lucide-react";

const dishSchema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().min(1, "Description is required"),
  price: z.coerce.number().min(0, "Price must be non-negative"),
  preparationTime: z.coerce.number().min(0, "Preparation time must be non-negative"),
  category: z.string().min(1, "Category is required"),
});

type DishFormValues = z.infer<typeof dishSchema>;

interface ManageDishModalProps {
  food?: any;
  isOpen: boolean;
  onClose: () => void;
}

export function ManageDishModal({ food, isOpen, onClose }: ManageDishModalProps) {
  const [createFood, { isLoading: isCreating }] = useCreateFoodMutation();
  const [updateFood, { isLoading: isUpdating }] = useUpdateFoodMutation();
  const { data: categoriesResponse } = useGetAllCategoriesQuery();
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(food?.image || null);

  const categories = categoriesResponse?.data?.map(c => ({
    label: c.name,
    value: c._id
  })) || [];

  const form = useForm<DishFormValues>({
    resolver: zodResolver(dishSchema) as any,
    defaultValues: {
      name: food?.name || "",
      description: food?.description || "",
      price: food ? Number(food.price) : 0,
      preparationTime: food ? Number(food.preparationTime) : 0,
      category: food?.category?._id || "",
    },
  });

  useEffect(() => {
    if (food) {
      form.reset({
        name: food?.name,
        description: food?.description,
        price: Number(food?.price),
        preparationTime: Number(food?.preparationTime),
        category: food?.category?._id || "",
      });
      setImagePreview(food?.image);
    } else {
      form.reset({
        name: "",
        description: "",
        price: 0,
        preparationTime: 0,
        category: "",
      });
      setImagePreview(null);
    }
  }, [food, form, isOpen]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = async (data: any) => {
    try {
      const formData = new FormData();
      formData.append("data", JSON.stringify(data));
      if (imageFile) {
        formData.append("image", imageFile);
      }

      if (food) {
        // Update
        const res = await updateFood({ id: food?._id, data: formData }).unwrap();
        if (res.success) {
          toast.success("Dish updated successfully!");
          onClose();
        }
      } else {
        // Create
        if (!imageFile) {
          toast.error("Please upload an image for the new dish.");
          return;
        }
        const res = await createFood(formData).unwrap();
        if (res.success) {
          toast.success("New dish added to the menu!");
          onClose();
        }
      }
    } catch (error: any) {
      toast.error(error?.data?.message || "An error occurred. Please try again.");
    }
  };

  const isLoading = isCreating || isUpdating;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl bg-card/60 backdrop-blur-2xl border-none shadow-2xl rounded-[2.5rem] p-0 overflow-hidden">
        <DialogHeader className="p-8 pb-4 bg-muted/20">
          <DialogTitle className="text-2xl font-black italic">
            {food ? "Refine Your Creation" : "Envision a New Dish"}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground font-medium italic">
            {food ? "Update the details of your culinary masterpiece." : "Add a fresh entry to your world-class menu."}
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="p-8 pt-2 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               {/* Left Side: Basic Info */}
               <div className="space-y-4">
                  <SInput name="name" label="Dish Name" placeholder="e.g. Truffle Infused Risotto" />
                  <SSelect name="category" label="Category" options={categories} placeholder="Select Category" />
                  <div className="grid grid-cols-2 gap-4">
                     <SInput name="price" label="Price ($)" type="number" step="0.01" />
                     <SInput name="preparationTime" label="Prep Time (mins)" type="number" />
                  </div>
               </div>

               {/* Right Side: Image & Description */}
               <div className="space-y-4">
                  <div className="space-y-2">
                     <label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Visual Representation</label>
                     <div className="relative group rounded-2xl overflow-hidden aspect-video bg-muted/40 border-2 border-dashed border-border/50 hover:border-primary/50 transition-all flex flex-col items-center justify-center cursor-pointer">
                        {imagePreview ? (
                          <>
                             <img src={imagePreview} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                             <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <Upload className="h-8 w-8 text-white" />
                             </div>
                          </>
                        ) : (
                          <div className="flex flex-col items-center gap-2 text-muted-foreground/40">
                             <UtensilsCrossed className="h-10 w-10" />
                             <span className="text-[10px] font-bold uppercase tracking-widest">Upload Masterpiece</span>
                          </div>
                        )}
                        <input 
                          type="file" 
                          className="absolute inset-0 opacity-0 cursor-pointer" 
                          onChange={handleImageChange}
                          accept="image/*"
                        />
                     </div>
                  </div>
                  <STextarea name="description" label="Culinary Description" placeholder="Describe the flavors, textures, and soul of this dish..." className="min-h-[100px]" />
               </div>
            </div>

            <DialogFooter className="bg-muted/20 -mx-8 -mb-8 p-8 flex items-center justify-between">
               <Button variant="ghost" type="button" onClick={onClose} className="rounded-xl font-bold italic">
                 Discard Changes
               </Button>
               <Button 
                type="submit" 
                disabled={isLoading}
                className="rounded-xl font-bold px-10 h-12 shadow-xl shadow-primary/20 bg-primary hover:bg-primary/90 transition-all active:scale-95"
               >
                 {isLoading ? (
                   <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    {food ? "Polishing..." : "Creating..."}
                   </>
                 ) : (
                   <>
                    {food ? "Update Dish" : "Launch Dish"}
                    <CheckCircle2 className="ml-2 h-4 w-4" />
                   </>
                 )}
               </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
