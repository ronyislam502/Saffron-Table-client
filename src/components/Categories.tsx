"use client";

import { Card, CardContent } from "@/components/ui/card";
import { ChevronRight } from "lucide-react";



import { useGetAllCategoriesQuery } from "@/redux/api/categoryApi";

export function Categories() {
  const { data: categoriesResponse, isLoading } = useGetAllCategoriesQuery();
  const apiCategories = categoriesResponse?.data || [];

  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Browse by <span className="text-primary italic">Category</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Find exactly what you&apos;re craving. Our diverse menu spans from light bites to decadent desserts.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {isLoading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-80 bg-muted animate-pulse rounded-3xl" />
            ))
          ) : (
            apiCategories.map((category) => (
              <Card key={category?._id} className="group relative overflow-hidden border-none cursor-pointer rounded-3xl h-80">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${category?.icon || "https://images.unsplash.com/photo-1541014741259-df549eb4bb1e?auto=format&fit=crop&q=80&w=400"})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent group-hover:via-black/40 transition-all duration-500" />
                
                <CardContent className="relative h-full flex flex-col justify-end p-8 text-white">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="text-sm font-medium opacity-80 mb-1 block">Explore Menu</span>
                    <h3 className="text-2xl font-bold flex items-center gap-2">
                      {category?.name}
                      <ChevronRight className="h-5 w-5 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 text-primary" />
                    </h3>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
