"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Search, SlidersHorizontal, Star } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { ShoppingCart, Utensils, X, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

import { useGetAllFoodsQuery } from "@/redux/api/foodApi";
import { useGetAllCategoriesQuery } from "@/redux/api/categoryApi";
import { useAppDispatch } from "@/redux/hooks";
import { addToCart } from "@/redux/features/cartSlice";
import { TFood } from "@/types/api";
import { toast } from "sonner";


interface FilterSidebarProps {
  search: string;
  setSearch: (val: string) => void;
  categories: string[];
  activeCategory: string;
  setActiveCategory: (val: string) => void;
  priceRange: number[];
  setPriceRange: (val: number[]) => void;
  isVegetarian: boolean;
  setIsVegetarian: (val: boolean) => void;
  isSpicy: boolean;
  setIsSpicy: (val: boolean) => void;
  resetFilters: () => void;
  isCategoriesLoading: boolean;
}

const FilterSidebar = ({
  search,
  setSearch,
  categories,
  activeCategory,
  setActiveCategory,
  priceRange,
  setPriceRange,
  isVegetarian,
  setIsVegetarian,
  isSpicy,
  setIsSpicy,
  resetFilters,
  isCategoriesLoading,
}: FilterSidebarProps) => (
  <div className="space-y-8">
    {/* Search */}
    <div className="space-y-3">
      <Label className="text-base font-bold">Search Dishes</Label>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input 
          placeholder="Search by name..." 
          className="pl-10 rounded-xl"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
    </div>

    {/* Categories */}
    <div className="space-y-3">
      <Label className="text-base font-bold">Categories</Label>
      <div className="flex flex-col gap-2">
        {isCategoriesLoading ? (
          <div className="space-y-2">
            {[1,2,3,4].map(i => <div key={i} className="h-10 bg-muted animate-pulse rounded-xl" />)}
          </div>
        ) : (
          categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "text-left px-4 py-2 rounded-xl transition-all text-sm font-medium",
                activeCategory === cat 
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" 
                  : "hover:bg-muted text-muted-foreground"
              )}
            >
              {cat}
            </button>
          ))
        )}
      </div>
    </div>

    {/* Price Range */}
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <Label className="text-base font-bold">Price Range</Label>
        <span className="text-sm font-medium text-primary">${priceRange[0]} - ${priceRange[1]}</span>
      </div>
      <Slider 
        value={priceRange} 
        min={0} 
        max={1000} 
        step={1} 
        onValueChange={setPriceRange}
        className="py-4"
      />
    </div>

    {/* Dietary */}
    <div className="space-y-4">
      <Label className="text-base font-bold">Dietary Preferences</Label>
      <div className="space-y-3">
        <div className="flex items-center space-x-3">
          <Checkbox 
            id="veg" 
            checked={isVegetarian} 
            onCheckedChange={(val) => setIsVegetarian(!!val)} 
          />
          <Label htmlFor="veg" className="text-sm cursor-pointer">Vegetarian Only</Label>
        </div>
        <div className="flex items-center space-x-3">
          <Checkbox 
            id="spicy" 
            checked={isSpicy} 
            onCheckedChange={(val) => setIsSpicy(!!val)} 
          />
          <Label htmlFor="spicy" className="text-sm cursor-pointer">Spicy Dishes Only</Label>
        </div>
      </div>
    </div>

    <Button 
      variant="outline" 
      className="w-full rounded-xl border-dashed"
      onClick={resetFilters}
    >
      <X className="mr-2 h-4 w-4" /> Reset Filters
    </Button>
  </div>
);

export default function MenuPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [isVegetarian, setIsVegetarian] = useState(false);
  const [isSpicy, setIsSpicy] = useState(false);
  const dispatch = useAppDispatch();

  // Fetch data
  const { data: foodsResponse, isLoading: isFoodsLoading } = useGetAllFoodsQuery({});
  const { data: categoriesResponse, isLoading: isCategoriesLoading } = useGetAllCategoriesQuery();

  const menuItems = foodsResponse?.data || [];
  const apiCategories = categoriesResponse?.data || [];
  const categories = ["All", ...apiCategories?.map(c => c.name)];

  // Filtering logic
  const filteredItems = useMemo(() => {
    return menuItems?.filter((item: TFood) => {
      const matchesSearch = item?.name?.toLowerCase()?.includes(search.toLowerCase()) || 
                          item?.description?.toLowerCase()?.includes(search.toLowerCase());
      const matchesCategory = activeCategory === "All" || item?.category?.name === activeCategory;
      const matchesPrice = (item?.price || 0) >= priceRange[0] && (item?.price || 0) <= priceRange[1];
      
      const matchesVeg = !isVegetarian || (item as any).isVegetarian;
      const matchesSpicy = !isSpicy || (item as any).isSpicy;

      return matchesSearch && matchesCategory && matchesPrice && matchesVeg && matchesSpicy;
    });
  }, [menuItems, search, activeCategory, priceRange, isVegetarian, isSpicy]);

  const resetFilters = () => {
    setSearch("");
    setActiveCategory("All");
    setPriceRange([0, 1000]);
    setIsVegetarian(false);
    setIsSpicy(false);
  };

  const handleAddToCart = (e: React.MouseEvent, item: TFood) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(addToCart(item));
    toast.success(`${item?.name} added to your bag!`);
  };

  const commonProps = {
    search,
    setSearch,
    categories,
    activeCategory,
    setActiveCategory,
    priceRange,
    setPriceRange,
    isVegetarian,
    setIsVegetarian,
    isSpicy,
    setIsSpicy,
    resetFilters,
    isCategoriesLoading,
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-muted/30 py-16 border-b">
        <div className="container mx-auto px-4 text-center space-y-4">
          <Badge variant="outline" className="px-4 py-1 rounded-full border-primary text-primary font-bold">
            Gourmet Selection
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Our <span className="text-primary italic">Exquisite</span> Menu
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore our curated selection of dishes, from farm-to-table favorites to our chef&apos;s experimental signature creations.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-72 shrink-0">
            <div className="sticky top-24">
              <FilterSidebar {...commonProps} />
            </div>
          </aside>

          {/* Mobile Filter Trigger */}
          <div className="lg:hidden mb-8">
            <Sheet>
              <SheetTrigger asChild>
                <Button className="w-full rounded-xl" size="lg">
                  <SlidersHorizontal className="mr-2 h-4 w-4" /> Filters & Categories
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px]">
                <SheetHeader className="mb-8">
                  <SheetTitle className="text-2xl font-bold">Menu Filters</SheetTitle>
                </SheetHeader>
                <FilterSidebar {...commonProps} />
              </SheetContent>
            </Sheet>
          </div>

          {/* Menu Grid */}
          <div className="flex-grow">
            <div className="flex justify-between items-center mb-8">
              <p className="text-muted-foreground font-medium">
                Showing <span className="text-foreground font-bold">{filteredItems?.length}</span> dishes
              </p>
            </div>

            {isFoodsLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {[1,2,3,4,5,6].map(i => (
                  <div key={i} className="h-[400px] bg-muted animate-pulse rounded-3xl" />
                ))}
              </div>
            ) : filteredItems.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {filteredItems?.map((item) => (
                  <Link key={item._id} href={`/menu/${item?._id}`} className="group block">
                    <Card className="group overflow-hidden border-none shadow-lg hover:shadow-2xl transition-all duration-500 rounded-3xl bg-card">
                      <div className="relative h-60 w-full overflow-hidden">
                        <img
                          src={item?.image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800"}
                          alt={item?.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute top-4 left-4 flex gap-2">
                          {item?.tags?.map((tag: string) => (
                            <Badge key={tag} className="bg-white/90 text-black hover:bg-white px-3 py-1 rounded-full font-bold backdrop-blur-md text-[10px] uppercase">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <CardHeader className="pt-6">
                        <div className="flex justify-between items-start mb-2">
                          <span className="text-xs font-bold text-primary uppercase tracking-widest">{item?.category?.name}</span>
                          <div className="flex items-center gap-1 bg-primary/10 px-2 py-0.5 rounded-full">
                            <Star className="h-3 w-3 fill-primary text-primary" />
                            <span className="text-xs font-bold text-primary">{item?.rating || 4.5}</span>
                          </div>
                        </div>
                        <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors">{item?.name}</CardTitle>
                        <p className="text-sm text-muted-foreground line-clamp-2 mt-2 font-light">{item?.description}</p>
                      </CardHeader>
                      <CardFooter className="flex items-center justify-between pb-8 pt-4">
                        <span className="text-2xl font-bold text-primary">${item?.price?.toFixed(2)}</span>
                        <Button 
                          size="icon" 
                          className="rounded-full h-12 w-12 shadow-lg shadow-primary/20 hover:scale-110 transition-transform"
                          onClick={(e) => handleAddToCart(e, item)}
                        >
                          <ShoppingCart className="h-5 w-5" />
                        </Button>
                      </CardFooter>
                    </Card>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-32 space-y-6 bg-muted/20 rounded-3xl border-2 border-dashed">
                <div className="bg-muted w-20 h-20 rounded-full flex items-center justify-center mx-auto">
                  <Utensils className="h-10 w-10 text-muted-foreground" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold">No dishes found</h3>
                  <p className="text-muted-foreground">Try adjusting your filters or search terms.</p>
                </div>
                <Button onClick={resetFilters} variant="outline" className="rounded-full">
                  Clear All Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
