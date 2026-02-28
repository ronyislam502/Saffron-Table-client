"use client";

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, ShoppingCart, Heart } from "lucide-react";
import Link from "next/link";



import { useGetAllFoodsQuery } from "@/redux/api/foodApi";

export function FeaturedFoods() {
  const { data: foodsResponse, isLoading } = useGetAllFoodsQuery({ limit: 4 });
  const featuredFoods = foodsResponse?.data || [];

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="space-y-4 max-w-2xl">
            <Badge variant="outline" className="px-4 py-1 rounded-full border-primary text-primary font-semibold">
              Exquisite Selection
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              Featured <span className="text-primary italic">Signature</span> Dishes
            </h2>
            <p className="text-muted-foreground text-lg">
              Explore our most popular and highly-rated chef&apos;s creations, crafted with the finest seasonal ingredients.
            </p>
          </div>
          <Button variant="link" asChild className="text-primary font-bold text-lg group">
            <Link href="/menu">
              View All Dishes <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {isLoading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-96 bg-muted animate-pulse rounded-3xl" />
            ))
          ) : (
            featuredFoods.map((food) => (
              <Link href={`/menu/${food?._id}`} key={food._id} className="group">
                <Card className="overflow-hidden border-none shadow-lg hover:shadow-2xl transition-all duration-500 rounded-3xl">
                  <div className="relative h-64 w-full overflow-hidden">
                    <img
                      src={food?.image || ""}
                      alt={food?.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-white/90 text-black hover:bg-white px-3 py-1 rounded-full font-bold backdrop-blur-md">
                        {food?.category?.name || "Special"}
                      </Badge>
                    </div>
                    <button className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full text-white transition-all">
                      <Heart className="h-5 w-5" />
                    </button>
                  </div>
                  <CardHeader className="pt-6">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-sm font-medium text-primary uppercase tracking-wider">{food?.category?.name}</span>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-bold">{4.5}</span>
                      </div>
                    </div>
                    <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors">{food?.name}</CardTitle>
                    <p className="text-sm text-muted-foreground line-clamp-2 mt-2">{food?.description}</p>
                  </CardHeader>
                  <CardFooter className="flex items-center justify-between pb-8 pt-4">
                    <span className="text-2xl font-bold text-primary">${food?.price?.toFixed(2)}</span>
                    <Button size="icon" className="rounded-full h-12 w-12 shadow-lg shadow-primary/20">
                      <ShoppingCart className="h-5 w-5" />
                    </Button>
                  </CardFooter>
                </Card>
              </Link>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
