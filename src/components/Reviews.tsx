"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Alex Thompson",
    role: "Food Critic",
    content: "The attention to detail in every dish is remarkable. SAVOR. isn't just a restaurant; it's a culinary journey that stays with you.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100",
    rating: 5,
  },
  {
    name: "Sarah Jenkins",
    role: "Local Foodie",
    content: "Absolutely stunning atmosphere and the Pan-Seared Scallops were a dream. The service was impeccable from start to finish.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Regular Guest",
    content: "I've been here multiple times, and the quality is consistently world-class. The wine pairing suggestions are always spot on.",
    avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=100",
    rating: 4,
  },
];

export function Reviews() {
  return (
    <section className="py-24 bg-primary/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <Badge variant="outline" className="px-4 py-1 rounded-full border-primary text-primary font-semibold">
            Testimonials
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            What Our <span className="text-primary italic">Guests</span> Say
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We take pride in delivering exceptional dining experiences. Here&apos;s a glimpse into the memories we&apos;ve created.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <Card key={index} className="bg-background border-none shadow-xl hover:-translate-y-2 transition-transform duration-300 rounded-3xl p-8 relative overflow-hidden">
               <Quote className="absolute top-4 right-8 h-24 w-24 text-primary/5 -z-0" />
              <CardContent className="p-0 space-y-6 relative z-10">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`h-5 w-5 ${i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-muted"}`} 
                    />
                  ))}
                </div>
                <p className="text-lg italic text-muted-foreground leading-relaxed">
                  &quot;{review?.content}&quot;
                </p>
                <div className="flex items-center gap-4 pt-4 border-t border-muted">
                  <Avatar className="h-12 w-12 border-2 border-primary/20">
                    <AvatarImage src={review?.avatar} alt={review?.name} />
                    <AvatarFallback>{review?.name?.[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-bold text-lg">{review?.name}</h4>
                    <p className="text-sm text-primary font-medium">{review?.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Badge } from "@/components/ui/badge";
export { Badge };
