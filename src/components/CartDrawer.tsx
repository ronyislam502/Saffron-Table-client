"use client";

import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { 
  removeFromCart, 
  updateQuantity, 
  selectCartItems, 
  selectCartTotalPrice 
} from "@/redux/features/cartSlice";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import Link from "next/link";

interface CartDrawerProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export function CartDrawer({ isOpen, setIsOpen }: CartDrawerProps) {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const totalPrice = useAppSelector(selectCartTotalPrice);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent className="w-full sm:max-w-md flex flex-col p-0 border-none bg-card/80 backdrop-blur-2xl">
        <SheetHeader className="p-6 border-b border-border/50 bg-muted/20">
          <SheetTitle className="text-2xl font-black italic flex items-center gap-2">
            <ShoppingBag className="h-6 w-6 text-primary" />
            Your Culinary Bag
          </SheetTitle>
        </SheetHeader>

        <div className="flex-grow overflow-y-auto p-6 space-y-6 custom-scrollbar">
          {items?.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
              <div className="bg-muted p-6 rounded-full">
                <ShoppingBag className="h-12 w-12 text-muted-foreground opacity-20" />
              </div>
              <div className="space-y-1">
                <h3 className="text-xl font-bold">Your bag is empty</h3>
                <p className="text-muted-foreground text-sm italic">
                  Explore our menu and add some masterpieces.
                </p>
              </div>
              <Button 
                onClick={() => setIsOpen(false)} 
                variant="outline" 
                className="rounded-full px-8 mt-4"
              >
                Start Exploring
              </Button>
            </div>
          ) : (
            items.map((item: any) => (
              <div key={item?._id} className="flex gap-4 group">
                <div className="h-20 w-20 rounded-2xl overflow-hidden shrink-0 border border-border/50">
                  <img src={item?.image} alt={item?.name} className="h-full w-full object-cover" />
                </div>
                <div className="flex-grow space-y-1">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-sm leading-tight group-hover:text-primary transition-colors line-clamp-1">
                      {item?.name}
                    </h4>
                    <button 
                      onClick={() => dispatch(removeFromCart(item?._id))}
                      className="text-muted-foreground hover:text-destructive transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="text-xs text-muted-foreground italic line-clamp-1">{item?.category?.name}</p>
                  <div className="flex justify-between items-center pt-2">
                    <span className="font-black text-primary">${item?.price?.toFixed(2)}</span>
                    <div className="flex items-center gap-3 bg-muted/40 rounded-full px-3 py-1 scale-90">
                      <button 
                        onClick={() => dispatch(updateQuantity({ id: item?._id, quantity: Math.max(1, (item?.quantity || 0) - 1) }))}
                        className="hover:text-primary transition-colors"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="text-xs font-bold w-4 text-center">{item?.quantity}</span>
                      <button 
                        onClick={() => dispatch(updateQuantity({ id: item?._id, quantity: item?.quantity + 1 }))}
                        className="hover:text-primary transition-colors"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-border/50 bg-muted/20 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground font-medium italic">Estimated Total</span>
              <span className="text-2xl font-black text-primary">${totalPrice?.toFixed(2)}</span>
            </div>
            <Link href="/checkout" className="block" onClick={() => setIsOpen(false)}>
              <Button className="w-full rounded-2xl h-14 font-bold text-lg shadow-xl shadow-primary/20 bg-primary hover:bg-primary/90 transition-all active:scale-95">
                Proceed to Checkout
              </Button>
            </Link>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
