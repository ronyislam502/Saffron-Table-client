"use client";

import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import { Plus } from "lucide-react";

const galleryImages = [
  {
    url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=800",
    span: "md:col-span-2 md:row-span-2",
    title: "Culinary Excellence",
  },
  {
    url: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=600",
    span: "md:col-span-1 md:row-span-1",
    title: "Ambiance",
  },
  {
    url: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=600",
    span: "md:col-span-1 md:row-span-1",
    title: "Signature Dishes",
  },
  {
    url: "https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?auto=format&fit=crop&q=80&w=600",
    span: "md:col-span-1 md:row-span-1",
    title: "Fine Spirits",
  },
  {
    url: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=600",
    span: "md:col-span-1 md:row-span-1",
    title: "Gourmet Plating",
  },
];

export function ImageGallery() {
  return (
    <section className="py-24 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <Badge variant="outline" className="px-4 py-1 rounded-full border-primary text-primary font-semibold">
            Visual Journey
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Captured <span className="text-primary italic">Moments</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A glimpse into the soul of our restaurant. From the heat of the kitchen to the elegance of the plate.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[250px]">
          {galleryImages.map((image, index) => (
            <div key={index} className={`group relative overflow-hidden rounded-3xl cursor-pointer ${image.span}`}>
              <img 
                src={image.url} 
                alt={image.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-[2px]">
                <div className="text-center text-white scale-75 group-hover:scale-100 transition-transform duration-500">
                  <div className="bg-white/20 p-3 rounded-full inline-block backdrop-blur-md mb-2">
                    <Plus className="h-8 w-8 text-white" />
                  </div>
                  <h4 className="text-xl font-bold tracking-tighter uppercase whitespace-nowrap">{image.title}</h4>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
