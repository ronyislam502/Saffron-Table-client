"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { SInput } from "@/components/forms/SInput";
import { SSelect } from "@/components/forms/SSelect";
import { STextarea } from "@/components/forms/STextarea";
import { Upload, X, UtensilsCrossed, Clock, DollarSign, Image as ImageIcon } from "lucide-react";
import { useGetAllCategoriesQuery } from "@/redux/api/categoryApi";
import { useCreateFoodMutation } from "@/redux/api/foodApi";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  category: z.string().min(1, "Please select a category"),
  price: z.string().refine((val) => !isNaN(Number(val)) && Number(val) > 0, "Price must be a positive number"),
  preparationTime: z.string().refine((val) => !isNaN(Number(val)) && Number(val) > 0, "Time must be a positive number"),
  description: z.string().min(10, "Description must be at least 10 characters"),
});

export default function AddDishPage() {
  const router = useRouter();
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  
  const { data: categoriesResponse, isLoading: isCategoriesLoading } = useGetAllCategoriesQuery();
  const [createFood, { isLoading: isCreating }] = useCreateFoodMutation();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      category: "",
      price: "",
      preparationTime: "",
      description: "",
    },
  });

  const categoryOptions = categoriesResponse?.data?.map((cat: any) => ({
    label: cat.name,
    value: cat._id,
  })) || [];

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

  const removeImage = () => {
    setImageFile(null);
    setImagePreview(null);
  };

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!imageFile) {
      toast.error("Please upload an image for the dish");
      return;
    }

    try {
      const formData = new FormData();
      // Backend expects a JSON string for data if using parseBody, 
      // but usually multer setups take fields directly. 
      // Looking at food.controller, it likely uses req.body.
      
      const payload = {
        name: values.name,
        category: values.category,
        price: Number(values.price),
        preparationTime: Number(values.preparationTime),
        description: values.description,
      };

      formData.append("data", JSON.stringify(payload));
      formData.append("image", imageFile);

      const res = await createFood(formData).unwrap();
      
      if (res.success) {
        toast.success("Dish added successfully!");
        router.push("/dashboard/admin");
      }
    } catch (error: any) {
      console.error("Failed to create food", error);
      toast.error(error?.data?.message || "Failed to create dish. Please try again.");
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-4"
      >
        <div className="bg-primary/10 p-3 rounded-2xl">
          <UtensilsCrossed className="h-8 w-8 text-primary" />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Add New Dish</h1>
          <p className="text-muted-foreground italic">Expand your culinary repertoire with a new masterpiece.</p>
        </div>
      </motion.div>

      <Card className="border-none shadow-2xl bg-card/40 backdrop-blur-xl overflow-hidden">
        <CardHeader className="border-b border-border/50 bg-muted/20">
          <CardTitle className="text-xl">Dish Details</CardTitle>
          <CardDescription>Fill in the specifics for your new menu item.</CardDescription>
        </CardHeader>
        <CardContent className="p-8">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Left Side: General Info */}
                <div className="space-y-6">
                  <SInput 
                    name="name" 
                    label="Dish Name" 
                    placeholder="e.g. Signature Truffle Pasta" 
                  />
                  
                  <SSelect 
                    name="category" 
                    label="Category" 
                    placeholder={isCategoriesLoading ? "Loading..." : "Select a category"} 
                    options={categoryOptions}
                    disabled={isCategoriesLoading}
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <SInput 
                      name="price" 
                      label="Price ($)" 
                      type="number"
                      placeholder="0.00" 
                    />
                    <SInput 
                      name="preparationTime" 
                      label="Prep Time (Min)" 
                      type="number"
                      placeholder="e.g. 25" 
                    />
                  </div>

                  <STextarea 
                    name="description" 
                    label="Description" 
                    placeholder="Tell your guests about the flavors, ingredients, and the story behind this dish..."
                    className="min-h-[150px]"
                  />
                </div>

                {/* Right Side: Image Upload */}
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                      Dish Photography
                    </label>
                    
                    <div className="relative aspect-square rounded-3xl border-2 border-dashed border-muted-foreground/20 bg-muted/10 flex items-center justify-center overflow-hidden group transition-all hover:border-primary/50">
                      <AnimatePresence mode="wait">
                        {imagePreview ? (
                          <motion.div 
                            key="preview"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="absolute inset-0 w-full h-full"
                          >
                            <img 
                              src={imagePreview} 
                              alt="Preview" 
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                              <Button 
                                type="button" 
                                variant="destructive" 
                                size="icon" 
                                className="rounded-full"
                                onClick={removeImage}
                              >
                                <X className="h-5 w-5" />
                              </Button>
                            </div>
                          </motion.div>
                        ) : (
                          <motion.div 
                            key="placeholder"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex flex-col items-center gap-4 p-8 text-center"
                          >
                            <div className="p-4 rounded-full bg-primary/10">
                              <Upload className="h-8 w-8 text-primary" />
                            </div>
                            <div>
                              <p className="font-bold text-sm">Upload High-Res Photo</p>
                              <p className="text-xs text-muted-foreground mt-1">PNG, JPG or WEBP up to 5MB</p>
                            </div>
                            <Button 
                              type="button" 
                              variant="outline" 
                              className="rounded-full border-primary/20 text-primary hover:bg-primary/5 shadow-sm"
                              onClick={() => document.getElementById('image-upload')?.click()}
                            >
                              Browse Files
                            </Button>
                          </motion.div>
                        )}
                      </AnimatePresence>
                      <input 
                        id="image-upload"
                        type="file" 
                        accept="image/*" 
                        className="hidden" 
                        onChange={handleImageChange}
                      />
                    </div>
                  </div>

                  {/* Summary Preview */}
                  <div className="p-6 rounded-3xl bg-primary/5 border border-primary/10 space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-primary flex items-center gap-2">
                       Listing Summary
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-muted-foreground">Dish Name</span>
                        <span className="font-bold">{form.watch("name") || "—"}</span>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-muted-foreground">Price</span>
                        <span className="font-bold text-primary">{form.watch("price") ? `$${form.watch("price")}` : "—"}</span>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-muted-foreground">Est. Time</span>
                        <span className="font-bold flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {form.watch("preparationTime") ? `${form.watch("preparationTime")} mins` : "—"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-4 pt-4 border-t border-border/50">
                <Button 
                  type="button" 
                  variant="ghost" 
                  className="rounded-xl font-bold h-12 px-8"
                  disabled={isCreating}
                  onClick={() => router.back()}
                >
                  Cancel
                </Button>
                <Button 
                  type="submit" 
                  className="rounded-xl font-bold h-12 px-12 shadow-xl shadow-primary/20 bg-primary hover:bg-primary/90 transition-all hover:scale-[1.02] active:scale-[0.98]"
                  disabled={isCreating}
                >
                  {isCreating ? (
                    <span className="flex items-center gap-2">
                      <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Creating...
                    </span>
                  ) : "Publish Dish"}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
