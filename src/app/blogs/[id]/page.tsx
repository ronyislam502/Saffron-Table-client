"use client";

import { use } from "react";
import { useGetSingleBlogQuery, useGetBlogsQuery } from "@/redux/api/blogApi";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Calendar, User, ArrowLeft, Share2, Facebook, Twitter, Linkedin, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

export default function BlogDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);

  // Fetch current blog
  const { data: blogResponse, isLoading, isError } = useGetSingleBlogQuery(id);
  const blog = blogResponse?.data;

  // Fetch more blogs for bottom section
  const { data: moreBlogsResponse } = useGetBlogsQuery({});
  const moreBlogs = moreBlogsResponse?.data?.filter((b: any) => b._id !== id).slice(0, 3) || [];

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (isError || !blog) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section with Large Image */}
      <div className="relative h-[70vh] min-h-[500px] w-full overflow-hidden">
        <img 
          src={blog.image || "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1200"} 
          alt={blog.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-background" />
        
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="container mx-auto px-4 text-center space-y-8 max-w-5xl">
            <Link 
              href="/" 
              className="inline-flex items-center text-xs font-black text-white/70 hover:text-white transition-all group mb-4 uppercase tracking-[0.3em] bg-white/10 backdrop-blur-md px-6 py-2 rounded-full border border-white/20"
            >
              <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
              Return to Journal
            </Link>
            
            <div className="flex justify-center flex-wrap gap-2">
              {blog.tags?.map((tag: string) => (
                <Badge key={tag} className="bg-primary text-white border-none rounded-full px-5 py-1.5 text-[10px] font-black uppercase tracking-widest shadow-xl">
                  {tag}
                </Badge>
              ))}
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter leading-[0.85] drop-shadow-2xl">
              {blog.title}
            </h1>

            <div className="flex flex-wrap items-center justify-center gap-8 text-white/90 text-[10px] font-black uppercase tracking-[0.2em]">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full overflow-hidden border-2 border-primary/50 shadow-lg">
                   <img src={blog.user?.avatar || "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"} className="h-full w-full object-cover" alt="Author" />
                </div>
                <span>{blog.user?.name || "Admin"}</span>
              </div>
              <span className="h-1 w-1 bg-primary rounded-full hidden md:block" />
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-primary" />
                <span>{new Date(blog.createdAt).toLocaleDateString("en-US", { month: 'long', day: 'numeric', year: 'numeric' })}</span>
              </div>
              <span className="h-1 w-1 bg-primary rounded-full hidden md:block" />
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                <span>6 Min Read</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Body */}
      <div className="container mx-auto px-4 -mt-32 relative z-10 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Article Pillar */}
          <div className="lg:col-span-8 space-y-16">
            <div className="bg-card p-10 md:p-20 rounded-[4rem] shadow-2xl border border-muted/50 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
                <Clock className="h-64 w-64 text-primary rotate-12" />
              </div>
              
              <div 
                className="prose prose-xl prose-invert max-w-none 
                prose-headings:font-black prose-headings:tracking-tighter prose-headings:text-foreground prose-headings:mb-10
                prose-p:text-muted-foreground prose-p:leading-[1.8] prose-p:font-medium prose-p:text-lg
                prose-strong:text-primary prose-strong:font-black
                prose-img:rounded-[3rem] prose-img:shadow-2xl prose-img:my-16
                prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:bg-muted/30 prose-blockquote:p-10 prose-blockquote:rounded-r-[2rem] prose-blockquote:italic"
                dangerouslySetInnerHTML={{ __html: blog.description }}
              />

              {/* Tags & Interaction Footer */}
              <div className="mt-24 pt-12 border-t border-muted/50 flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="flex flex-wrap justify-center md:justify-start gap-3">
                  {blog.tags?.map((tag: string) => (
                    <span key={tag} className="text-[11px] font-black uppercase tracking-widest text-muted-foreground bg-muted/30 px-5 py-2.5 rounded-full hover:bg-primary hover:text-white transition-all cursor-pointer border border-muted/50">
                      #{tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center gap-6">
                  <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground opacity-60">Share Context:</span>
                  <div className="flex gap-3">
                    {[Facebook, Twitter, Linkedin, Share2].map((Icon, i) => (
                      <Button key={i} variant="outline" size="icon" className="h-12 w-12 rounded-full bg-muted/20 border-muted hover:border-primary hover:text-primary hover:scale-110 transition-all shadow-lg active:scale-95">
                        <Icon className="h-5 w-5" />
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Author Card - Full Width Mob / In Pillar */}
            <div className="bg-muted/20 p-12 rounded-[3.5rem] border border-muted/50 flex flex-col md:flex-row items-center gap-10">
               <div className="relative shrink-0">
                 <div className="h-32 w-32 rounded-[2.5rem] overflow-hidden border-4 border-primary/20 rotate-3 group-hover:rotate-0 transition-transform">
                    <img src={blog.user?.avatar || "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"} className="h-full w-full object-cover" alt="Author" />
                 </div>
                 <div className="absolute -bottom-2 -right-2 bg-primary h-10 w-10 rounded-2xl flex items-center justify-center border-4 border-background rotate-12">
                   <User className="h-5 w-5 text-white" />
                 </div>
               </div>
               <div className="text-center md:text-left space-y-4">
                  <div>
                    <h3 className="text-3xl font-black tracking-tighter">Written by {blog.user?.name}</h3>
                    <p className="text-xs text-primary font-black uppercase tracking-[0.2em] mt-1">Lead Culinary Visionary</p>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed max-w-xl italic">
                    "Every dish tells a story, and every ingredient is a character. I've spent a decade exploring the intersection of modern gastronomy and soulful storytelling."
                  </p>
                  <div className="flex justify-center md:justify-start gap-4">
                    <Button variant="link" className="p-0 h-auto text-[10px] font-black uppercase tracking-widest text-primary hover:no-underline">
                      Follow Author →
                    </Button>
                    <Button variant="link" className="p-0 h-auto text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:no-underline">
                      View All Articles
                    </Button>
                  </div>
               </div>
            </div>
          </div>

          {/* Sidebar / Dynamic Info */}
          <div className="lg:col-span-4 space-y-10">
            {/* Minimal Subscribe */}
            <div className="bg-primary p-12 rounded-[3.5rem] shadow-2xl text-white space-y-6 relative overflow-hidden group">
               <div className="absolute -bottom-10 -right-10 opacity-10 rotate-12 group-hover:scale-110 transition-transform duration-700">
                 <Share2 className="h-40 w-40" />
               </div>
               <h3 className="text-4xl font-black tracking-tighter uppercase italic leading-[0.8] mb-2">Taste the <br/> Future.</h3>
               <p className="text-[13px] text-white/80 leading-relaxed font-medium">Get exclusive restaurant secrets and sneak peeks at our seasonal creations.</p>
               <div className="space-y-3 relative z-10">
                  <input 
                    type="email" 
                    placeholder="Curious Reader Email" 
                    className="w-full bg-white/10 border-white/20 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-white/50 transition-all placeholder:text-white/40" 
                  />
                  <Button className="w-full bg-white text-primary hover:bg-white/90 rounded-2xl h-14 font-black uppercase tracking-widest text-xs shadow-xl active:scale-95 transition-transform">
                    Unlock Stories
                  </Button>
               </div>
            </div>

            {/* Top Trending Category List UI Mock */}
            <div className="bg-card p-10 rounded-[3.5rem] border border-muted/50 shadow-xl space-y-8">
               <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Journal Chapters</h4>
               <div className="space-y-4">
                  {["Culinary Techniques", "Seasonal Menus", "Internal News", "Chef Interviews", "Sustainability"].map((cat) => (
                    <div key={cat} className="flex items-center justify-between group cursor-pointer">
                       <span className="text-sm font-bold group-hover:text-primary transition-colors">{cat}</span>
                       <span className="text-[10px] font-bold bg-muted px-2 py-1 rounded-lg group-hover:bg-primary group-hover:text-white transition-all">
                         {Math.floor(Math.random() * 20) + 5}
                       </span>
                    </div>
                  ))}
               </div>
            </div>
          </div>
        </div>

        {/* RELATED STORIES: BOTTOM GRID */}
        {moreBlogs.length > 0 && (
          <div className="mt-40 space-y-16">
            <div className="flex flex-col md:flex-row justify-between items-end gap-8 border-b-2 border-muted/30 pb-12">
              <div className="space-y-4">
                <Badge variant="outline" className="px-5 py-1.5 rounded-full border-primary/30 text-primary font-black text-[11px] uppercase tracking-[0.2em] bg-primary/5">
                  Expand Your Palate
                </Badge>
                <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-none">More from <span className="text-primary italic">Journal</span></h2>
              </div>
              <Button variant="link" asChild className="text-primary font-black uppercase tracking-[0.15em] text-xs h-auto p-0 hover:no-underline group mb-2">
                <Link href="/" className="flex items-center">
                   Explore Full Archive 
                   <ArrowLeft className="ml-3 h-5 w-5 rotate-180 group-hover:translate-x-3 transition-transform duration-500" />
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {moreBlogs.map((post: any) => (
                <Link key={post._id} href={`/blogs/${post._id}`} className="group block h-full">
                  <Card className="h-full overflow-hidden border-none shadow-xl group-hover:shadow-[0_40px_80px_-15px_rgba(0,0,0,0.1)] transition-all duration-700 rounded-[3.5rem] bg-card flex flex-col hover:-translate-y-4">
                    <div className="relative h-72 overflow-hidden">
                      <img 
                        src={post.image || "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800"} 
                        alt={post.title} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent transition-opacity duration-700" />
                      <div className="absolute top-6 left-6 flex gap-2">
                        <Badge className="bg-white/90 text-black border-none rounded-full px-4 py-1.5 text-[9px] font-black uppercase tracking-widest backdrop-blur-md">
                          Recommended
                        </Badge>
                      </div>
                      <div className="absolute bottom-6 left-6 flex items-center gap-3 text-white text-[9px] font-black uppercase tracking-widest bg-black/40 backdrop-blur-lg px-4 py-2 rounded-2xl">
                         <Calendar className="h-3 w-3 text-primary" />
                         {new Date(post.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                    
                    <CardContent className="p-10 flex flex-col flex-grow space-y-6">
                      <div className="space-y-3 flex-grow">
                        <h4 className="text-2xl font-black group-hover:text-primary transition-colors tracking-tighter leading-[1.1] line-clamp-2">
                          {post.title}
                        </h4>
                        <p className="text-muted-foreground text-sm font-medium line-clamp-3 leading-relaxed opacity-70">
                          {post.description.replace(/<[^>]*>/g, '').slice(0, 150)}...
                        </p>
                      </div>
                      <div className="pt-4 flex items-center justify-between border-t border-muted/50">
                        <span className="text-[10px] font-black uppercase tracking-widest text-primary flex items-center gap-2">
                          Keep Reading <ArrowLeft className="h-3 w-3 rotate-180" />
                        </span>
                        <div className="h-2 w-2 bg-primary rounded-full group-hover:scale-[2] transition-transform duration-500" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
