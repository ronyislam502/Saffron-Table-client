"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { 
  Form, 
  FormControl, 
  FormField, 
  FormItem, 
  FormLabel, 
  FormMessage 
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { 
  ArrowLeft, 
  Upload, 
  X, 
  Save, 
  Loader2,
  Plus
} from "lucide-react";
import { useCreateBlogMutation } from "@/redux/api/blogApi";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { RichTextEditor } from "@/components/ui/rich-text-editor";

const blogSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  description: z.string().min(20, "Description must be at least 20 characters"),
});

type BlogFormValues = z.infer<typeof blogSchema>;

export default function CreateBlogPage() {
  const router = useRouter();
  const [createBlog, { isLoading }] = useCreateBlogMutation();
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");

  const form = useForm<BlogFormValues>({
    resolver: zodResolver(blogSchema),
    defaultValues: {
      title: "",
      description: "",
    },
  });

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

  const handleAddTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()]);
      setTagInput("");
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  async function onSubmit(data: BlogFormValues) {
    if (!imageFile) {
      toast.error("Please upload a header image for your journal entry.");
      return;
    }

    const formData = new FormData();
    const blogData = {
      title: data.title,
      description: data.description,
      tags: tags,
    };

    formData.append("data", JSON.stringify(blogData));
    formData.append("image", imageFile);

    try {
      const res = await createBlog(formData).unwrap();
      if (res.success) {
        toast.success("Journal entry published successfully!");
        router.push("/dashboard/admin/blogs");
      }
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to create blog post");
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/admin/blogs">
            <Button variant="ghost" size="icon" className="rounded-xl border border-border/50">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">New Journal Entry</h1>
            <p className="text-muted-foreground mt-1 font-medium">Draft your next culinary story.</p>
          </div>
        </div>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Editor */}
          <div className="lg:col-span-2 space-y-8">
            <Card className="border-none shadow-2xl bg-card rounded-[2.5rem] overflow-hidden">
               <CardContent className="p-8 space-y-8">
                  <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/70">Article Title</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="The Art of Seasonal Sourcing..." 
                            {...field} 
                            className="h-16 text-2xl font-bold rounded-2xl border-none bg-muted/20 focus-visible:ring-primary/20 px-6" 
                          />
                        </FormControl>
                        <FormMessage className="text-[10px] font-bold" />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/70">Content</FormLabel>
                        <FormControl>
                          <RichTextEditor 
                            value={field.value}
                            onChange={field.onChange}
                            placeholder="Start writing your culinary masterpiece..." 
                          />
                        </FormControl>
                        <FormMessage className="text-[10px] font-bold" />
                      </FormItem>
                    )}
                  />
               </CardContent>
            </Card>
          </div>

          {/* Sidebar Settings */}
          <div className="space-y-8">
            {/* Image Upload */}
            <Card className="border-none shadow-xl bg-card/50 backdrop-blur-sm rounded-3xl overflow-hidden p-6 space-y-4">
               <h3 className="text-[10px] font-black uppercase tracking-widest text-primary">Cover Image</h3>
               <div 
                 className={cn(
                   "relative h-48 rounded-2xl border-2 border-dashed transition-all flex flex-col items-center justify-center text-center p-4 group overflow-hidden",
                   imagePreview ? "border-primary/20" : "border-muted-foreground/20 bg-muted/10 hover:bg-muted/20"
                 )}
               >
                 {imagePreview ? (
                   <>
                     <img src={imagePreview} className="absolute inset-0 w-full h-full object-cover" />
                     <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <Button 
                          type="button" 
                          variant="destructive" 
                          size="sm" 
                          className="rounded-xl h-10 px-4"
                          onClick={() => {
                            setImageFile(null);
                            setImagePreview(null);
                          }}
                        >
                          <X className="h-4 w-4 mr-2" />
                          Remove
                        </Button>
                     </div>
                   </>
                 ) : (
                   <>
                     <div className="h-12 w-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <Upload className="h-6 w-6" />
                     </div>
                     <p className="text-xs font-bold text-muted-foreground">Drop your image or <span className="text-primary hover:underline cursor-pointer">browse</span></p>
                     <p className="text-[9px] text-muted-foreground/60 mt-2">Recommended: 1200x800px</p>
                     <input 
                       type="file" 
                       accept="image/*" 
                       className="absolute inset-0 opacity-0 cursor-pointer"
                       onChange={handleImageChange}
                     />
                   </>
                 )}
               </div>
            </Card>

            {/* Tags */}
            <Card className="border-none shadow-xl bg-card/50 backdrop-blur-sm rounded-3xl p-6 space-y-4">
               <h3 className="text-[10px] font-black uppercase tracking-widest text-primary">Classification</h3>
               <div className="space-y-4">
                 <div className="flex gap-2">
                   <Input 
                     placeholder="Add tag..." 
                     value={tagInput}
                     onChange={(e) => setTagInput(e.target.value)}
                     onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                     className="rounded-xl h-10 bg-muted/30 border-none text-xs"
                   />
                   <Button 
                     type="button" 
                     size="icon" 
                     className="rounded-xl h-10 w-10 shrink-0"
                     onClick={handleAddTag}
                   >
                     <Plus className="h-4 w-4" />
                   </Button>
                 </div>
                 <div className="flex flex-wrap gap-2">
                    {tags.length === 0 && (
                      <p className="text-[10px] italic text-muted-foreground">Categorize your story...</p>
                    )}
                    {tags.map(tag => (
                      <Badge key={tag} className="pl-3 pr-1 py-1 rounded-xl bg-primary/10 text-primary border-none text-[10px] font-bold flex items-center gap-1 group">
                         {tag}
                         <button 
                           type="button"
                           onClick={() => handleRemoveTag(tag)}
                           className="h-4 w-4 rounded-full hover:bg-primary hover:text-white transition-colors flex items-center justify-center"
                         >
                            <X className="h-3 w-3" />
                         </button>
                      </Badge>
                    ))}
                 </div>
               </div>
            </Card>

            {/* Publishing */}
            <Button 
              type="submit" 
              disabled={isLoading}
              className="w-full h-16 rounded-3xl bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-[0.2em] text-sm shadow-2xl shadow-primary/20 transition-all active:scale-[0.98] group"
            >
              {isLoading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <>
                  Publish Journal
                  <Save className="h-4 w-4 ml-3 group-hover:scale-110 transition-transform" />
                </>
              )}
            </Button>
            <Link href="/dashboard/admin/blogs" className="block text-center">
               <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors cursor-pointer">Discard Draft</span>
            </Link>
          </div>
        </form>
      </Form>
    </div>
  );
}
