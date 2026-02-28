"use client";

import { useGetFavoritesQuery, useToggleFavoriteMutation } from "@/redux/api/userApi";
import { useAppSelector } from "@/redux/hooks";
import { useCurrentUser } from "@/redux/features/authSlice";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Heart, 
  ShoppingBag, 
  Clock, 
  UtensilsCrossed,
  Loader2,
  Trash2,
  Plus
} from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function FavoritesPage() {
  const user = useAppSelector(useCurrentUser);
  const { data: favoritesResponse, isLoading } = useGetFavoritesQuery(
    user?.email || "",
    { skip: !user?.email }
  );
  const [toggleFavorite, { isLoading: isToggling }] = useToggleFavoriteMutation();

  const favorites = favoritesResponse?.data || [];

  const handleRemoveFavorite = async (foodId: string) => {
    try {
      await toggleFavorite(foodId).unwrap();
      toast.success("Removed from favorites");
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to remove from favorites");
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="bg-rose-500/10 p-3 rounded-2xl shadow-inner">
            <Heart className="h-8 w-8 text-rose-500 fill-rose-500" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">My Favorites</h1>
            <p className="text-muted-foreground mt-1 font-medium italic">
              Your curated collection of must-have flavors.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-widest text-muted-foreground bg-muted/30 px-4 py-2 rounded-full border border-border/50">
           {favorites.length} Items Saved
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="border-none shadow-xl bg-card/40 backdrop-blur-xl animate-pulse aspect-[3/4] rounded-[2rem]" />
          ))}
        </div>
      ) : favorites.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <AnimatePresence mode="popLayout">
            {favorites.map((food: any, idx: number) => (
              <motion.div
                key={food._id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
                transition={{ delay: idx * 0.05, type: "spring", stiffness: 260, damping: 20 }}
              >
                <Card className="group relative border-none shadow-2xl bg-card/40 backdrop-blur-xl rounded-[2rem] overflow-hidden hover:shadow-primary/20 transition-all duration-500 border-t border-white/10">
                  {/* Image Section */}
                  <div className="relative aspect-square overflow-hidden">
                    <img 
                      src={food.image} 
                      alt={food.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60" />
                    
                    {/* Action Buttons Overlay */}
                    <div className="absolute top-4 right-4 flex flex-col gap-2">
                      <Button 
                        variant="destructive" 
                        size="icon" 
                        className="rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 bg-white/10 backdrop-blur-md hover:bg-rose-500 border border-white/20"
                        onClick={() => handleRemoveFavorite(food._id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                       <div>
                          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary-foreground/70 mb-1">
                             {food.category?.name || "Premium"}
                          </p>
                          <h3 className="text-lg font-bold text-white leading-tight truncate max-w-[150px]">
                            {food.name}
                          </h3>
                       </div>
                       <div className="bg-white/20 backdrop-blur-xl px-3 py-1.5 rounded-2xl border border-white/20">
                          <span className="text-white font-black text-sm">${food.price.toFixed(2)}</span>
                       </div>
                    </div>
                  </div>

                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center justify-between text-xs text-muted-foreground font-medium">
                       <span className="flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 text-primary" />
                          {food.preparationTime} min prep
                       </span>
                       <span className="flex items-center gap-1.5">
                          <UtensilsCrossed className="h-3.5 w-3.5 text-primary" />
                          Gourmet
                       </span>
                    </div>
                    
                    <p className="text-xs text-muted-foreground line-clamp-2 italic leading-relaxed">
                      {food.description}
                    </p>

                    <Button className="w-full rounded-2xl font-bold bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 flex items-center gap-2 group/btn h-11 transition-all">
                       <Plus className="h-4 w-4 group-hover/btn:rotate-90 transition-transform" />
                       Add to Cart
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="py-24 flex flex-col items-center justify-center text-center space-y-8 animate-in fade-in slide-in-from-top-4 duration-1000">
          <div className="relative">
             <div className="h-32 w-32 rounded-[2.5rem] bg-rose-500/5 rotate-12 absolute -inset-4 blur-xl animate-pulse" />
             <div className="h-32 w-32 rounded-[2.5rem] bg-card/40 backdrop-blur-xl flex items-center justify-center shadow-2xl relative border border-white/10 group overflow-hidden">
                <Heart className="h-16 w-16 text-muted-foreground/20 group-hover:scale-125 transition-transform duration-700 group-hover:text-rose-500/20" />
                <ShoppingBag className="h-8 w-8 text-rose-500 absolute animate-bounce" />
             </div>
          </div>
          <div className="space-y-3">
            <h3 className="text-3xl font-black tracking-tight italic">Your collection is empty</h3>
            <p className="text-muted-foreground max-w-sm mx-auto font-medium leading-relaxed">
              Don't let these flavors wait! Explore our signature menu and heart your favorites for quick access.
            </p>
          </div>
          <Link href="/">
            <Button className="rounded-[1.5rem] px-10 h-14 font-black bg-primary hover:bg-primary/90 shadow-2xl shadow-primary/30 text-base flex items-center gap-3 transition-all hover:scale-[1.05] active:scale-[0.95]">
              Explore Collection
              <ShoppingBag className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}
