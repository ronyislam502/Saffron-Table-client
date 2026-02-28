"use client";

import * as React from "react";
import Autoplay from "embla-carousel-autoplay";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=2070",
    title: "Savor the Art of Fine Dining",
    description: "A symphony of flavors crafted with passion. Experience a journey through the finest ingredients and innovative techniques.",
    cta: "Reserve a Table",
  },
  {
    image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=2074",
    title: "Exquisite Signature Dishes",
    description: "Discover our seasonal menu featuring contemporary takes on classic flavor profiles, curated by world-class chefs.",
    cta: "View Menu",
  },
  {
    image: "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&q=80&w=2070",
    title: "An Unforgettable Atmosphere",
    description: "From intimate dinners to grand celebrations, our space offers the perfect backdrop for your most cherished moments.",
    cta: "Explore Gallery",
  },
  {
    image: "https://images.unsplash.com/photo-1550966841-3ee32c84232d?auto=format&fit=crop&q=80&w=2074",
    title: "Masterful Culinary Craft",
    description: "Witness the precision and dedication that goes into every plate. We believe in excellence without compromise.",
    cta: "Our Story",
  },
];

export function HeroCarousel() {
  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  );

  return (
    <section className="relative w-full">
      <Carousel
        plugins={[plugin.current]}
        className="w-full"
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
      >
        <CarouselContent>
          {slides.map((slide, index) => (
            <CarouselItem key={index}>
              <div className="relative h-[80vh] w-full overflow-hidden">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-[10000ms] hover:scale-110" 
                  style={{ backgroundImage: `url(${slide.image})` }}
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
                
                <div className="relative h-full flex items-center justify-center text-center text-white px-4">
                  <div className="max-w-4xl space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight">
                      {slide.title.split(' ').map((word, i) => (
                        word === "Fine" || word === "Dishing" || word === "Signature" || word === "Atmosphere" || word === "Craft" ? 
                        <span key={i} className="text-primary italic"> {word} </span> : ` ${word} `
                      ))}
                    </h1>
                    <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto font-light leading-relaxed">
                      {slide.description}
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                      <Button size="lg" className="rounded-full px-10 text-lg shadow-xl shadow-primary/20 hover:scale-105 transition-all">
                        {slide.cta}
                      </Button>
                      <Button size="lg" variant="outline" className="rounded-full px-10 text-lg bg-white/10 hover:bg-white/20 border-white/40 text-white backdrop-blur-md transition-all">
                        Experience Savor
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="hidden md:block">
          <CarouselPrevious className="left-8 bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-sm" />
          <CarouselNext className="right-8 bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-sm" />
        </div>
      </Carousel>
    </section>
  );
}
