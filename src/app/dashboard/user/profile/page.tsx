"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { 
  useGetSingleUserQuery, 
  useUpdateUserMutation 
} from "@/redux/api/userApi";
import { useAppSelector } from "@/redux/hooks";
import { useCurrentUser } from "@/redux/features/authSlice";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SInput } from "@/components/forms/SInput";
import { Form } from "@/components/ui/form";
import { 
  User as UserIcon, 
  Mail, 
  Phone, 
  MapPin, 
  Camera, 
  Save, 
  Loader2,
  ShieldCheck,
  CheckCircle2
} from "lucide-react";
import { toast } from "sonner";


const profileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().optional(),
  address: z.object({
    street: z.string().optional(),
    city: z.string().optional(),
    postalCode: z.string().optional(),
    country: z.string().optional(),
  }),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export default function ProfilePage() {
  const currentUser = useAppSelector(useCurrentUser);
  const { data: userResponse, isLoading: isFetching } = useGetSingleUserQuery(
    currentUser?.email || "",
    { skip: !currentUser?.email }
  );
  const [updateUser, { isLoading: isUpdating }] = useUpdateUserMutation();
  
  const user = userResponse?.data;
  
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: "",
      phone: "",
      address: {
        street: "",
        city: "",
        postalCode: "",
        country: "",
      },
    },
  });

  useEffect(() => {
    if (user) {
      form.reset({
        name: user?.name || "",
        phone: user?.phone || "",
        address: {
          street: user?.address?.street || "",
          city: user?.address?.city || "",
          postalCode: user?.address?.postalCode || "",
          country: user?.address?.country || "",
        },
      });
      if (user?.avatar) {
        setImagePreview(user?.avatar);
      }
    }
  }, [user, form]);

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

  const onSubmit = async (data: ProfileFormValues) => {
    if (!user?._id) return;
    
    try {
      const formData = new FormData();
      formData.append("data", JSON.stringify(data));
      if (imageFile) {
        formData.append("avatar", imageFile);
      }
      
      await updateUser({
        id: user?._id,
        data: formData,
      }).unwrap();
      
      toast.success("Profile updated successfully!");
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to update profile");
    }
  };

  if (isFetching) {
    return (
      <div className="h-full flex items-center justify-center">
        <Loader2 className="h-8 w-8 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Profile</h1>
          <p className="text-muted-foreground mt-1 font-medium italic">
            Manage your personal identity and contact details.
          </p>
        </div>
        <div className="flex items-center gap-2">
           {user?.role === "ADMIN" ? (
             <Badge className="bg-primary/10 text-primary border-primary/20 rounded-full px-4 py-1.5 font-bold text-[10px] uppercase tracking-widest">
               <ShieldCheck className="h-3 w-3 mr-2" />
               Administrator
             </Badge>
           ) : (
             <Badge variant="outline" className="rounded-full px-4 py-1.5 font-bold text-[10px] uppercase tracking-widest border-primary/20 bg-primary/5 text-primary">
               Platinum Member
             </Badge>
           )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Avatar Section */}
        <Card className="md:col-span-1 border-none shadow-2xl bg-card/40 backdrop-blur-xl p-8 flex flex-col items-center text-center group">
          <div className="relative">
            <div className="h-40 w-40 rounded-full bg-muted border-4 border-background shadow-2xl overflow-hidden relative group/avatar">
              {imagePreview ? (
                <img src={imagePreview} className="w-full h-full object-cover transition-transform duration-700 group-hover/avatar:scale-110" />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-primary/5">
                  <UserIcon className="h-16 w-16 text-primary/20" />
                </div>
              )}
              <label 
                htmlFor="avatar-upload" 
                className="absolute inset-0 bg-black/40 opacity-0 group-hover/avatar:opacity-100 transition-opacity flex flex-col items-center justify-center cursor-pointer backdrop-blur-[2px]"
              >
                <Camera className="h-8 w-8 text-white mb-2" />
                <span className="text-[10px] font-bold text-white uppercase tracking-widest">Update Photo</span>
                <input 
                  id="avatar-upload" 
                  type="file" 
                  accept="image/*" 
                  className="hidden" 
                  onChange={handleImageChange}
                />
              </label>
            </div>
            <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-white p-1.5 rounded-full shadow-lg border-4 border-background">
               <CheckCircle2 className="h-4 w-4" />
            </div>
          </div>
          
          <div className="mt-6 space-y-1">
            <h2 className="text-xl font-bold">{user?.name}</h2>
            <p className="text-xs text-muted-foreground font-medium flex items-center justify-center gap-2">
              <Mail className="h-3 w-3" />
              {user?.email}
            </p>
          </div>

          <div className="w-full mt-8 pt-6 border-t border-border/50">
             <div className="flex items-center justify-between text-xs px-2">
                <span className="text-muted-foreground font-medium italic">Acc. Status:</span>
                <Badge className="bg-emerald-500/10 text-emerald-500 border-none px-2 py-0 text-[9px] font-bold uppercase">
                  {user?.status || "Active"}
                </Badge>
             </div>
          </div>
        </Card>

        {/* Form Section */}
        <Card className="md:col-span-2 border-none shadow-2xl bg-card/40 backdrop-blur-xl overflow-hidden">
          <CardHeader className="border-b border-border/50 bg-muted/20 px-8 py-6">
             <CardTitle className="text-lg">Account Information</CardTitle>
             <CardDescription>Keep your contact and shipping details up to date.</CardDescription>
          </CardHeader>
          <CardContent className="p-8">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <SInput 
                  name="name" 
                  label="Display Name" 
                  placeholder="Your full name" 
                />
                <SInput 
                  name="phone" 
                  label="Phone Number" 
                  placeholder="+1 (555) 000-0000" 
                />
              </div>

              <div className="space-y-4 pt-4 border-t border-border/50">
                <h3 className="text-sm font-bold flex items-center gap-2 text-primary">
                  <MapPin className="h-4 w-4" />
                  Primary Address
                </h3>
                <div className="grid grid-cols-1 gap-6">
                  <SInput 
                    name="address.street" 
                    label="Street" 
                    placeholder="123 Culinary Ave" 
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                     <div className="sm:col-span-1">
                        <SInput 
                          name="address.city" 
                          label="City" 
                          placeholder="Food Town" 
                        />
                     </div>
                     <div className="sm:col-span-1">
                        <SInput 
                          name="address.postalCode" 
                          label="Postal Code" 
                          placeholder="10001" 
                        />
                     </div>
                     <div className="sm:col-span-1">
                        <SInput 
                          name="address.country" 
                          label="Country" 
                          placeholder="Cuisine Land" 
                        />
                     </div>
                  </div>
                </div>
              </div>

              <div className="pt-6 flex justify-end">
                <Button 
                  type="submit" 
                  disabled={isUpdating}
                  className="rounded-xl font-bold shadow-lg shadow-primary/20 bg-primary hover:bg-primary/90 min-w-[140px] transition-all"
                >
                  {isUpdating ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4 mr-2" />
                      Save Changes
                    </>
                  )}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
        </Card>
      </div>
    </div>
  );
}
