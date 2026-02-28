import { HeroCarousel } from "@/components/HeroCarousel";
import { FeaturedFoods } from "@/components/FeaturedFoods";
import { Categories } from "@/components/Categories";
import { Reviews } from "@/components/Reviews";
import { Blogs } from "@/components/Blogs";
import { ImageGallery } from "@/components/ImageGallery";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";


export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Carousel */}
      <HeroCarousel />

      {/* Intro Section */}
      <section className="py-24 container mx-auto px-4 text-center">
         <div className="max-w-3xl mx-auto space-y-8">
            <Badge variant="outline" className="px-6 py-1.5 rounded-full border-primary/20 bg-primary/5 text-primary text-sm font-bold uppercase tracking-widest">
              Welcome to Savor.
            </Badge>
            <h2 className="text-5xl md:text-6xl font-bold leading-tight">
              Where Every Flavor Tells a <span className="text-primary italic">Story</span>
            </h2>
            <p className="text-xl text-muted-foreground font-light leading-relaxed">
              For over two decades, we&apos;ve been the heart of gourmet dining in the city. Our commitment to excellence, sustainable sourcing, and culinary innovation creates more than just a meal—it&apos;s an unforgettable sensory experience.
            </p>
            <div className="flex items-center justify-center gap-6 pt-4">
               <div className="flex flex-col items-center">
                  <span className="text-4xl font-bold text-primary">20+</span>
                  <span className="text-sm font-medium text-muted-foreground uppercase tracking-tighter">Years of Excellence</span>
               </div>
               <div className="w-[1px] h-12 bg-border" />
               <div className="flex flex-col items-center">
                  <span className="text-4xl font-bold text-primary">15+</span>
                  <span className="text-sm font-medium text-muted-foreground uppercase tracking-tighter">Award Winning Chefs</span>
               </div>
               <div className="w-[1px] h-12 bg-border" />
               <div className="flex flex-col items-center">
                  <span className="text-4xl font-bold text-primary">50k+</span>
                  <span className="text-sm font-medium text-muted-foreground uppercase tracking-tighter">Happy Guests</span>
               </div>
            </div>
         </div>
      </section>

      {/* Featured Foods */}
      <FeaturedFoods />

      {/* Categories */}
      <Categories />

      {/* Image Gallery */}
      <ImageGallery />

      {/* Reviews */}
      <Reviews />

      {/* Blogs */}
      <Blogs />

      {/* Final CTA */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center space-y-8">
          <h2 className="text-4xl md:text-6xl font-bold">Ready to Experience <span className="italic block md:inline">Perfection?</span></h2>
          <p className="text-xl opacity-90 max-w-2xl mx-auto font-light">
            Book your table today and join us for an evening of exquisite tastes and refined atmosphere.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
            <Link href="/book-table">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 rounded-full px-12 text-lg font-bold shadow-2xl transition-all">
                Book a Table Now
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="border-white/40 hover:bg-white/10 text-white rounded-full px-12 text-lg font-medium backdrop-blur-md transition-all">
              Private Events
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
