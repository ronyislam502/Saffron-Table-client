"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, User, ArrowRight } from "lucide-react";
import Link from "next/link";

import { useGetBlogsQuery } from "@/redux/api/blogApi";

export function Blogs() {
  const { data: blogsResponse, isLoading } = useGetBlogsQuery({});
  const blogs = blogsResponse?.data || [];

  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="space-y-4 max-w-2xl">
            <Badge variant="outline" className="px-4 py-1 rounded-full border-primary text-primary font-semibold">
              Latest Stories
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground transition-all duration-300">
              From Our <span className="text-primary italic">Journal</span>
            </h2>
            <p className="text-muted-foreground text-lg font-light leading-relaxed">
              Explore the culinary inspiration, expert techniques, and restaurant news that define the <span className="font-bold text-primary">SnackZilla</span> lifestyle.
            </p>
          </div>
          <Button variant="link" className="text-primary font-bold text-lg group hover:no-underline px-0 h-auto" asChild>
             <Link href="/blogs" className="flex items-center">
                All Articles <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-2 transition-transform" />
             </Link>
          </Button>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-[400px] w-full bg-muted animate-pulse rounded-[2.5rem]" />
            ))}
          </div>
        ) : blogs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogs.slice(0, 3).map((post) => (
              <Card key={post._id} className="group border-none shadow-lg hover:shadow-2xl transition-all duration-500 rounded-[2.5rem] overflow-hidden bg-card/50 backdrop-blur-sm">
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={post.image || ""} 
                    alt={post.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    {post.tags?.slice(0, 2).map(tag => (
                      <Badge key={tag} className="bg-white/90 text-black hover:bg-white rounded-full px-3 py-1 text-[10px] font-black uppercase backdrop-blur-md">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
                <CardHeader className="space-y-4 pt-8 px-8">
                  <div className="flex items-center gap-4 text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">
                    <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5 text-primary" /> {new Date(post.createdAt).toLocaleDateString()}</span>
                    <span className="flex items-center gap-1.5"><User className="h-3.5 w-3.5 text-primary" /> {post.user?.name || "Team SnackZilla"}</span>
                  </div>
                  <CardTitle className="text-xl font-black group-hover:text-primary transition-colors leading-tight cursor-pointer tracking-tighter">
                    {post.title}
                  </CardTitle>
                  <p className="text-black text-sm line-clamp-3 leading-relaxed font-medium opacity-80">
                    {post.description.replace(/<[^>]*>/g, '')}
                  </p>
                </CardHeader>
                <div className="px-8 pb-8">
                  <Button variant="outline" className="rounded-full w-full border-primary/20 hover:border-primary group/btn uppercase tracking-widest text-[10px] h-11 font-black transition-all hover:bg-primary hover:text-white" asChild>
                    <Link href={`/blogs/${post._id}`}>
                      Read Full Story <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-muted/20 rounded-[3rem] border-2 border-dashed border-muted">
            <h3 className="text-2xl font-bold text-muted-foreground">Stories are brewing...</h3>
            <p className="text-muted-foreground">No blog posts available at the moment. Check back soon!</p>
          </div>
        )}
      </div>
    </section>
  );
}

