"use client";

import { use, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { 
  ArrowLeft, 
  Star, 
  ShoppingCart, 
  Heart, 
  Flame, 
  Leaf, 
  AlertCircle,
  Plus,
  Minus,
  ChefHat
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { notFound } from "next/navigation";
import { cn } from "@/lib/utils";

import { useGetSingleFoodQuery } from "@/redux/api/foodApi";
import { useGetFoodsByCategoryQuery } from "@/redux/api/categoryApi";
import { useGetReviewsByFoodIdQuery } from "@/redux/api/reviewApi";
import { TFood } from "@/types/api";

export default function FoodDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [quantity, setQuantity] = useState(1);

  // Fetch data
  const { data: foodResponse, isLoading: isFoodLoading, isError } = useGetSingleFoodQuery(id);
  const food = foodResponse?.data;

  // Fetch reviews
  const { data: reviewsResponse, isLoading: isReviewsLoading } = useGetReviewsByFoodIdQuery(id);
  const reviews = reviewsResponse?.data || [];

  // Fetch related foods (by category)
  const { data: relatedResponse, isLoading: isRelatedLoading } = useGetFoodsByCategoryQuery(food?.category?._id || "", {
    skip: !food?.category?._id
  });

  if (isFoodLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (isError || !food) {
    notFound();
  }

  const relatedFoods = relatedResponse?.data?.filter(item => item._id !== food._id).slice(0, 3) || [];

  // MOCK DATA for missing backend fields
  const ingredients = food.ingredients || ["Specially selected seasonal produce", "Premium spices", "Hand-picked herbs"];
  const nutrition = food.nutrition || { calories: 350, protein: "12g", carbs: "45g", fat: "15g" };
  const allergens = food.allergens || ["None identified"];

  const averageRating = reviews.length > 0 
    ? (reviews.reduce((acc, rev) => acc + rev.rating, 0) / reviews.length).toFixed(1)
    : food.rating || 4.5;

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="container mx-auto px-4 py-8">
        <Link 
          href="/menu" 
          className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors group mb-8"
        >
          <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          Back to Menu
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20">
          {/* Left: Image Section */}
          <div className="space-y-6">
            <div className="relative aspect-square md:aspect-[4/3] lg:aspect-square overflow-hidden rounded-[2.5rem] shadow-2xl">
              <img 
                src={food.image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800"} 
                alt={food.name} 
                className="w-full h-full object-cover"
              />
              <div className="absolute top-6 left-6 flex flex-col gap-2">
                {food.tags?.map((tag) => (
                  <Badge key={tag} className="bg-white/90 text-black hover:bg-white px-4 py-1.5 rounded-full font-black backdrop-blur-md shadow-xl text-xs uppercase tracking-tighter">
                    {tag}
                  </Badge>
                )) || (
                  <Badge className="bg-white/90 text-black hover:bg-white px-4 py-1.5 rounded-full font-black backdrop-blur-md shadow-xl text-xs uppercase tracking-tighter">
                    Signature
                  </Badge>
                )}
              </div>
              <button className="absolute top-6 right-6 p-3 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full text-white transition-all shadow-xl">
                <Heart className="h-6 w-6" />
              </button>
            </div>
            
            <div className="grid grid-cols-4 gap-4">
               {[1,2,3,4].map((i) => (
                 <div key={i} className="aspect-square rounded-2xl overflow-hidden cursor-pointer border-2 border-transparent hover:border-primary transition-all opacity-60 hover:opacity-100">
                    <img src={food.image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800"} className="w-full h-full object-cover" alt="Gallery" />
                 </div>
               ))}
            </div>
          </div>

          {/* Right: Info Section */}
          <div className="flex flex-col justify-center space-y-10">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-primary border-primary font-bold px-3 py-0.5 rounded-full text-[10px] uppercase tracking-widest">
                  {food.category?.name || "Special"}
                </Badge>
                <div className="flex items-center gap-1 bg-yellow-400/10 px-2 py-0.5 rounded-full">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  <span className="text-xs font-black text-yellow-600">{averageRating}</span>
                </div>
                <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest ml-1">
                  ({reviews.length} {reviews.length === 1 ? 'Review' : 'Reviews'})
                </span>
              </div>
              <h1 className="text-5xl md:text-6xl font-black tracking-tighter leading-[0.9]">
                {food.name}
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed font-light">
                {food.description}
              </p>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-5xl font-black text-primary">${food.price?.toFixed(2)}</span>
              <div className="flex items-center bg-muted/50 rounded-2xl p-1 gap-2 border border-muted">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="rounded-xl h-10 w-10 hover:bg-background"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-8 text-center font-bold text-lg">{quantity}</span>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="rounded-xl h-10 w-10 hover:bg-background"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="flex gap-4">
              <Button size="lg" className="flex-grow h-16 rounded-2xl text-lg font-bold shadow-xl shadow-primary/20 transition-all hover:scale-[1.02] active:scale-[0.98]">
                <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
              </Button>
              <Button variant="outline" size="lg" className="h-16 w-16 rounded-2xl border-2">
                <Heart className="h-6 w-6" />
              </Button>
            </div>

            <Tabs defaultValue="details" className="w-full">
              <TabsList className="w-full grid grid-cols-4 h-12 bg-muted/30 rounded-xl p-1">
                <TabsTrigger value="details" className="rounded-lg font-bold text-[10px] uppercase tracking-widest">Soul</TabsTrigger>
                <TabsTrigger value="nutrition" className="rounded-lg font-bold text-[10px] uppercase tracking-widest">Energy</TabsTrigger>
                <TabsTrigger value="allergens" className="rounded-lg font-bold text-[10px] uppercase tracking-widest">Safety</TabsTrigger>
                <TabsTrigger value="reviews" className="rounded-lg font-bold text-[10px] uppercase tracking-widest">Feedback</TabsTrigger>
              </TabsList>
              
              <TabsContent value="details" className="mt-6 space-y-4">
                <div className="flex items-start gap-3">
                  <ChefHat className="h-5 w-5 text-primary shrink-0" />
                  <div>
                    <h4 className="font-bold mb-1">Ingredients Story</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Crafted with {ingredients.join(", ").toLowerCase()}. We source these delicacies daily to ensure an unparalleled experience.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  {food.isVegetarian && (
                    <Badge variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-100 rounded-lg px-3 py-1">
                      <Leaf className="mr-1 h-3 w-3" /> Vegetarian
                    </Badge>
                  )}
                  {food.isSpicy && (
                    <Badge variant="secondary" className="bg-red-100 text-red-700 hover:bg-red-100 rounded-lg px-3 py-1">
                      <Flame className="mr-1 h-3 w-3" /> Spicy
                    </Badge>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="nutrition" className="mt-6">
                <div className="grid grid-cols-4 gap-4 text-center">
                  {[
                    { label: "Calories", value: nutrition.calories },
                    { label: "Protein", value: nutrition.protein },
                    { label: "Carbs", value: nutrition.carbs },
                    { label: "Fat", value: nutrition.fat },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-muted/30 py-4 rounded-2xl border border-muted">
                      <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest mb-1">{stat.label}</p>
                      <p className="text-lg font-black">{stat.value}</p>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="allergens" className="mt-6">
                <div className="bg-muted/30 p-4 rounded-2xl flex items-start gap-3 border border-muted">
                  <AlertCircle className="h-5 w-5 text-amber-500 shrink-0" />
                  <div>
                    <h4 className="font-bold mb-1 text-sm">Allergy Information</h4>
                    <p className="text-xs text-muted-foreground">
                      This dish contains: <span className="font-bold text-foreground">{allergens.length > 0 ? allergens.join(", ") : "No common allergens"}</span>. Please inform our staff of any severe allergies before ordering.
                    </p>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="reviews" className="mt-6">
                <div className="space-y-6 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                  {isReviewsLoading ? (
                    <div className="space-y-4">
                      {[1, 2].map(i => (
                        <div key={i} className="h-24 bg-muted animate-pulse rounded-2xl" />
                      ))}
                    </div>
                  ) : reviews.length > 0 ? (
                    reviews.map((review: any) => (
                      <div key={review._id} className="bg-muted/20 p-5 rounded-2xl border border-muted/50 space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-full overflow-hidden bg-primary/10 border border-primary/20">
                              {review.user?.avatar ? (
                                <img src={review.user.avatar} alt={review.user.name} className="h-full w-full object-cover" />
                              ) : (
                                <div className="h-full w-full flex items-center justify-center text-primary font-bold text-sm">
                                  {review.user?.name?.charAt(0)}
                                </div>
                              )}
                            </div>
                            <div>
                              <h5 className="font-bold text-sm">{review.user?.name}</h5>
                              <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-widest">
                                {new Date(review.createdAt).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-0.5">
                            {[...Array(5)].map((_, i) => (
                              <Star 
                                key={i} 
                                className={cn(
                                  "h-3 w-3",
                                  i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-muted/40"
                                )} 
                              />
                            ))}
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground italic leading-relaxed">
                          "{review.feedback}"
                        </p>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-10 bg-muted/20 rounded-2xl border border-dashed border-muted">
                      <Star className="h-8 w-8 text-muted/40 mx-auto mb-3" />
                      <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest italic">No feedback yet. Be the first to try!</p>
                    </div>
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Related Section */}
        {isRelatedLoading ? (
          <div className="mt-32 grid grid-cols-3 gap-8">
            {[1,2,3].map(i => <div key={i} className="h-64 bg-muted animate-pulse rounded-3xl" />)}
          </div>
        ) : relatedFoods.length > 0 && (
          <div className="mt-32 space-y-12">
            <div className="flex flex-col md:flex-row justify-between items-end gap-6">
              <div className="space-y-4">
                <Badge variant="outline" className="px-4 py-1 rounded-full border-primary text-primary font-bold">
                  Recommended
                </Badge>
                <h2 className="text-4xl font-black tracking-tighter">Complete Your <span className="text-primary italic">Experience</span></h2>
              </div>
              <Button variant="link" asChild className="text-primary font-bold">
                <Link href="/menu">Explore Full Menu →</Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedFoods.map((item) => (
                <Link key={item._id} href={`/menu/${item?._id}`} className="group block">
                  <Card className="overflow-hidden border-none shadow-lg group-hover:shadow-2xl transition-all duration-500 rounded-[2rem] bg-card">
                    <div className="relative h-64 overflow-hidden">
                      <img src={item.image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800"} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-[10px] font-bold text-primary uppercase tracking-widest">{item.category?.name}</span>
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          <span className="text-xs font-bold">{item.rating || 4.5}</span>
                        </div>
                      </div>
                      <h4 className="text-xl font-bold group-hover:text-primary transition-colors">{item.name}</h4>
                      <p className="text-primary font-bold mt-2">${item.price?.toFixed(2)}</p>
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
