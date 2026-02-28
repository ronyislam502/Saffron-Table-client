"use client";

import { useState } from "react";
import { 
  Plus, 
  Search, 
  MoreVertical, 
  Edit2, 
  Trash2, 
  Eye, 
  Filter,
  Loader2,
  BookOpen
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useGetBlogsQuery, useDeleteBlogMutation } from "@/redux/api/blogApi";
import { toast } from "sonner";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export default function AdminBlogsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const { data: blogsResponse, isLoading } = useGetBlogsQuery({});
  const [deleteBlog, { isLoading: isDeleting }] = useDeleteBlogMutation();

  const blogs = blogsResponse?.data || [];
  const filteredBlogs = blogs.filter(blog => 
    blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    blog.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this blog post? This action cannot be undone.")) {
      try {
        await deleteBlog(id).unwrap();
        toast.success("Blog post deleted successfully");
      } catch (error: any) {
        toast.error(error?.data?.message || "Failed to delete blog post");
      }
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Journal Management</h1>
          <p className="text-muted-foreground mt-1 font-medium">
            Create, edit, and curate your restaurant&apos;s culinary stories.
          </p>
        </div>
        <Link href="/dashboard/admin/blogs/create">
          <Button className="rounded-xl px-6 h-12 shadow-xl shadow-primary/20 bg-primary hover:bg-primary/90 font-bold group">
            <Plus className="h-5 w-5 mr-2 group-hover:rotate-90 transition-transform" />
            New Journal Entry
          </Button>
        </Link>
      </div>

      <Card className="border-none shadow-xl bg-card/50 backdrop-blur-sm overflow-hidden">
        <CardHeader className="p-6 border-b border-border/50">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <div className="relative flex-grow max-w-md group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <Input 
                placeholder="Search by title or tags..." 
                className="pl-10 rounded-xl bg-muted/50 border-none focus-visible:ring-primary/20 h-11"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon" className="rounded-xl border-border/50">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="h-64 flex flex-col items-center justify-center space-y-4">
              <Loader2 className="h-10 w-10 animate-spin text-primary" />
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Fetching Journal Records...</p>
            </div>
          ) : filteredBlogs.length === 0 ? (
            <div className="h-64 flex flex-col items-center justify-center space-y-4 text-center p-8">
              <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center">
                 <BookOpen className="h-8 w-8 text-muted-foreground" />
              </div>
              <div>
                <p className="font-bold text-lg">No entries found</p>
                <p className="text-sm text-muted-foreground max-w-xs">Start sharing your culinary expertise by creating your first blog post.</p>
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-muted/30 border-b border-border/50">
                    <th className="text-left p-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Article</th>
                    <th className="text-left p-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Author</th>
                    <th className="text-left p-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Date</th>
                    <th className="text-left p-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Tags</th>
                    <th className="text-right p-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                  <AnimatePresence>
                    {filteredBlogs.map((blog, idx) => (
                      <motion.tr 
                        key={blog._id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className="hover:bg-muted/20 transition-colors group"
                      >
                        <td className="p-6">
                          <div className="flex items-center gap-4">
                            <div className="h-12 w-12 rounded-xl bg-muted overflow-hidden shrink-0 border border-border/50">
                              {blog.image ? (
                                <img src={blog.image} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500" />
                              ) : (
                                <BookOpen className="h-6 w-6 m-3 text-muted-foreground" />
                              )}
                            </div>
                            <div className="max-w-xs md:max-w-sm">
                              <p className="text-sm font-bold truncate group-hover:text-primary transition-colors">{blog.title}</p>
                              <p className="text-[10px] text-muted-foreground line-clamp-1 mt-1">{blog.description.replace(/<[^>]*>/g, '')}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-6">
                           <div className="flex items-center gap-2">
                             <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
                               <span className="text-[10px] font-bold text-primary">{blog.user?.name.charAt(0)}</span>
                             </div>
                             <span className="text-sm font-medium">{blog.user?.name}</span>
                           </div>
                        </td>
                        <td className="p-6">
                          <span className="text-xs font-medium text-muted-foreground">
                            {new Date(blog.createdAt).toLocaleDateString()}
                          </span>
                        </td>
                        <td className="p-6">
                          <div className="flex flex-wrap gap-1">
                            {blog.tags.slice(0, 2).map(tag => (
                              <Badge key={tag} variant="outline" className="text-[9px] px-1.5 py-0 border-primary/20 bg-primary/5 text-primary">
                                {tag}
                              </Badge>
                            ))}
                            {blog.tags.length > 2 && (
                               <span className="text-[9px] font-bold text-muted-foreground">+{blog.tags.length - 2}</span>
                            )}
                          </div>
                        </td>
                        <td className="p-6 text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="rounded-xl hover:bg-muted">
                                <MoreVertical className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-48 rounded-2xl p-2 border border-border/50 shadow-2xl">
                              <Link href={`/blogs/${blog._id}`} target="_blank">
                                <DropdownMenuItem className="rounded-xl cursor-pointer gap-2 p-3">
                                  <Eye className="h-4 w-4 text-blue-500" />
                                  <span className="font-bold text-xs uppercase">Preview Site</span>
                                </DropdownMenuItem>
                              </Link>
                              <Link href={`/dashboard/admin/blogs/edit/${blog._id}`}>
                                <DropdownMenuItem className="rounded-xl cursor-pointer gap-2 p-3">
                                  <Edit2 className="h-4 w-4 text-amber-500" />
                                  <span className="font-bold text-xs uppercase">Edit Article</span>
                                </DropdownMenuItem>
                              </Link>
                              <DropdownMenuItem 
                                className="rounded-xl cursor-pointer gap-2 p-3 text-destructive focus:bg-destructive/10 focus:text-destructive"
                                onClick={() => handleDelete(blog._id)}
                              >
                                <Trash2 className="h-4 w-4" />
                                <span className="font-bold text-xs uppercase">Delete Entry</span>
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
