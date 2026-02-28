"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Utensils, Star, Heart, Award, Leaf, Users, Quote } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{ backgroundImage: "url('/assets/about_hero.png')" }}
        />
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
        <div className="relative container mx-auto px-4 text-center text-white space-y-6">
          <Badge variant="outline" className="px-6 py-1.5 rounded-full border-primary/40 bg-primary/10 text-primary text-sm font-bold uppercase tracking-widest backdrop-blur-md">
            Our Heritage
          </Badge>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            Crafting Culinary <br />
            <span className="text-primary italic">Legacies</span> Since 1998
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-white/80 font-light leading-relaxed">
            Welcome to SAVOR., where history, passion, and innovation meet on every plate.
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="/assets/about_history.png" 
                  alt="Restaurant History" 
                  className="w-full h-[600px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-primary p-8 rounded-3xl shadow-xl hidden md:block">
                <p className="text-4xl font-bold text-primary-foreground">25+</p>
                <p className="text-primary-foreground/80 font-medium">Years of Flavor</p>
              </div>
            </div>
            <div className="space-y-8">
              <Badge variant="outline" className="px-4 py-1 rounded-full border-primary text-primary font-bold">
                Our Story
              </Badge>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                From a Humble Beginning to <span className="text-primary italic">Global Recognition</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed font-light">
                Founded by Chef Marcus Vane in 1998, SAVOR. began as a small, intimate bistro with a single goal: to celebrate the purity of local ingredients through masterful technique. What started with just six tables and a passion for perfection has grown into a world-renowned destination for epicureans.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed font-light">
                Every dish we serve is a testament to our history—a blend of time-honored traditions passed down through generations and vanguard innovations that push the boundaries of modern cuisine.
              </p>
              <div className="grid grid-cols-2 gap-8 pt-4">
                <div className="space-y-2">
                  <h4 className="text-xl font-bold">Local Sourcing</h4>
                  <p className="text-muted-foreground text-sm">We partner with over 30 local organic farms for the freshest produce.</p>
                </div>
                <div className="space-y-2">
                  <h4 className="text-xl font-bold">Culinary Mastery</h4>
                  <p className="text-muted-foreground text-sm">Our kitchen team brings together decades of Michelin-star experience.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <Badge variant="outline" className="px-4 py-1 rounded-full border-primary text-primary font-bold">
              Our Philosophy
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              Values that <span className="text-primary italic">Shape</span> Our Kitchen
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Leaf, title: "Sustainability", desc: "We are committed to a zero-waste policy and ethical sourcing practices that honor our planet." },
              { icon: Heart, title: "Authenticity", desc: "Every flavor is honest. We avoid shortcuts to preserve the true essence of our ingredients." },
              { icon: Utensils, title: "Innovation", desc: "While we respect tradition, we constantly evolve through culinary experimentation and craft." },
            ].map((item, i) => (
              <Card key={i} className="border-none shadow-lg hover:shadow-xl transition-all duration-300 rounded-3xl p-8 bg-background group">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  <item.icon className="h-7 w-7" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Showcase */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="space-y-4 max-w-2xl">
              <Badge variant="outline" className="px-4 py-1 rounded-full border-primary text-primary font-bold">
                The Artisans
              </Badge>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                Meet the <span className="text-primary italic">Masterminds</span>
              </h2>
              <p className="text-muted-foreground text-lg">
                Our kitchen is led by a diverse team of culinary experts, each bringing a unique perspective to our signature style.
              </p>
            </div>
            <Button variant="outline" className="rounded-full px-8">Join Our Team</Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                name: "Marcus Vane",
                role: "Founder & Executive Chef",
                image: "/assets/chef_marcus.png",
                bio: "With 30 years in the kitchen, Marcus believes that simplicity is the ultimate sophistication.",
              },
              {
                name: "Elena Rossi",
                role: "Pastry Chef",
                image: "/assets/chef_elena.png",
                bio: "Elena's desserts are legendary for their architectural beauty and bold flavor pairings.",
              },
              {
                name: "Jonathan Chen",
                role: "Sous Chef",
                image: "/assets/chef_jonathan.png",
                bio: "Jonathan brings a modern, tech-forward approach to traditional cooking techniques.",
              },
            ].map((member, i) => (
              <div key={i} className="group space-y-6">
                <div className="relative overflow-hidden rounded-3xl aspect-[4/5]">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-60" />
                  <Quote className="absolute top-6 left-6 h-10 w-10 text-white/20 group-hover:text-primary transition-colors duration-500" />
                </div>
                <div className="space-y-2">
                  <h4 className="text-2xl font-bold">{member.name}</h4>
                  <p className="text-primary font-medium uppercase tracking-widest text-xs">{member.role}</p>
                  <p className="text-muted-foreground pt-2 italic">&quot;{member.bio}&quot;</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="py-24 bg-primary text-primary-foreground overflow-hidden relative">
        <div className="absolute top-0 right-0 p-24 opacity-10">
           <Award className="h-96 w-96 text-white" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <Badge className="bg-white text-primary rounded-full px-6 py-1.5 font-bold">
                Excellence Recognized
              </Badge>
              <h2 className="text-4xl md:text-6xl font-bold leading-tight">
                A Journey Guided by <br />
                <span className="italic">Excellence</span>
              </h2>
              <p className="text-xl opacity-90 font-light leading-relaxed">
                While our greatest reward is the smile of a satisfied guest, we are proud to have been recognized by the most prestigious culinary organizations in the world.
              </p>
              <div className="flex flex-wrap gap-12 pt-8">
                <div className="flex flex-col items-center gap-3">
                  <Star className="h-10 w-10 text-yellow-400 fill-yellow-400" />
                  <span className="font-bold tracking-widest uppercase text-xs">3 Michelin Stars</span>
                </div>
                 <div className="flex flex-col items-center gap-3">
                  <Award className="h-10 w-10 text-white" />
                  <span className="font-bold tracking-widest uppercase text-xs">Chef of the Year 2023</span>
                </div>
                 <div className="flex flex-col items-center gap-3">
                  <Users className="h-10 w-10 text-white" />
                  <span className="font-bold tracking-widest uppercase text-xs">Top Rated Service</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {[
                "Vogue Dining", "Culinary Review", "Gourmet Traveller", "Global Gastronomy", "Fine Food Magazine", "Epicurean Weekly"
              ].map((brand, i) => (
                <div key={i} className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl flex items-center justify-center grayscale hover:grayscale-0 transition-all cursor-crosshair">
                  <span className="text-lg font-bold opacity-60 hover:opacity-100">{brand}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
