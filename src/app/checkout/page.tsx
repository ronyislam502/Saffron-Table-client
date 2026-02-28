"use client";

import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { 
  selectCartItems, 
  selectCartTotalPrice, 
  clearCart,
  CartItem
} from "@/redux/features/cartSlice";
import { useCurrentUser } from "@/redux/features/authSlice";
import { useCreateOrderMutation } from "@/redux/api/orderApi";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ShoppingBag, CreditCard, ChevronLeft, Loader2, Utensils, MapPin, Phone, Mail } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function CheckoutPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const user = useAppSelector(useCurrentUser);
  const cartItems = useAppSelector(selectCartItems);
  const totalPrice = useAppSelector(selectCartTotalPrice);
  const [createOrder, { isLoading }] = useCreateOrderMutation();

  const tax = totalPrice * 0.1;
  const grandTotal = totalPrice + tax;

  const handlePlaceOrder = async () => {
    if (!user) {
      toast.error("Please login to place an order");
      router.push("/login?redirect=/checkout");
      return;
    }

    if (cartItems.length === 0) {
      toast.error("Your bag is empty");
      return;
    }

    try {
      const orderData = {
        user: user?._id,
        foods: cartItems.map((item: CartItem) => ({
          food: item?._id,
          quantity: item?.quantity
        }))
      };

      const res = await createOrder(orderData).unwrap();
      
      if (res.success && res.data) {
        toast.success("Order initiated! Redirecting to payment...");
        dispatch(clearCart());
        // Redirect to the payment URL returned from server (AmarPay)
        window.location.href = res.data;
      }
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to create order. Please try again.");
    }
  };


  return (
    <div className="min-h-screen bg-background pt-24 pb-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <Link 
          href="/menu" 
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8 font-medium italic"
        >
          <ChevronLeft className="h-4 w-4" />
          Back to Menu
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column: Delivery & Summary */}
          <div className="lg:col-span-2 space-y-8">
            <h1 className="text-4xl font-black italic tracking-tight">Finalizing Your <span className="text-primary">Order</span></h1>
            
            <Card className="border-none shadow-2xl bg-card/40 backdrop-blur-xl rounded-[2.5rem] overflow-hidden">
               <CardHeader className="p-8 border-b border-border/50 bg-muted/20">
                  <CardTitle className="text-xl font-bold flex items-center gap-3">
                     <MapPin className="h-5 w-5 text-primary" /> Delivery Details
                  </CardTitle>
               </CardHeader>
               <CardContent className="p-8 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                     <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Customer Name</label>
                        <p className="font-bold flex items-center gap-2"><Utensils className="h-3 w-3 text-primary/40" /> {user?.name}</p>
                     </div>
                     <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Email Address</label>
                        <p className="font-bold flex items-center gap-2"><Mail className="h-3 w-3 text-primary/40" /> {user?.email}</p>
                     </div>
                     <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Phone Number</label>
                        <p className="font-bold flex items-center gap-2"><Phone className="h-3 w-3 text-primary/40" /> {user?.phone || "Not provided"}</p>
                     </div>
                     <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Delivery Address</label>
                        <p className="font-bold flex items-center gap-2 leading-relaxed">
                          <MapPin className="h-3 w-3 text-primary/40 shrink-0" /> 
                          {user?.address ? (
                            `${user?.address?.street}, ${user?.address?.city}, ${user?.address?.state}, ${user?.address?.country}`
                          ) : "Please update your profile with a delivery address."}
                        </p>
                     </div>
                  </div>
                  {!user?.address && (
                    <Link href="/dashboard/user/profile">
                      <Button variant="outline" className="mt-4 rounded-xl border-dashed">
                        Update Address to Continue
                      </Button>
                    </Link>
                  )}
               </CardContent>
            </Card>

            <Card className="border-none shadow-2xl bg-card/40 backdrop-blur-xl rounded-[2.5rem] overflow-hidden">
               <CardHeader className="p-8 border-b border-border/50 bg-muted/20">
                  <CardTitle className="text-xl font-bold flex items-center gap-3">
                     <ShoppingBag className="h-5 w-5 text-primary" /> Order Items
                  </CardTitle>
               </CardHeader>
               <div className="divide-y divide-border/30">
                  {cartItems.map((item: CartItem) => (
                    <div key={item?._id} className="p-6 flex gap-4 hover:bg-muted/10 transition-colors">
                       <div className="h-20 w-20 rounded-2xl overflow-hidden shrink-0 border border-border/50">
                          <img src={item?.image} alt={item?.name} className="h-full w-full object-cover" />
                       </div>
                       <div className="flex-grow flex justify-between">
                          <div className="space-y-1">
                             <h4 className="font-bold text-lg">{item?.name}</h4>
                             <p className="text-xs text-muted-foreground italic">{item?.category?.name}</p>
                             <div className="text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full inline-block mt-2">
                                Qty: {item?.quantity}
                             </div>
                          </div>
                          <div className="text-right">
                             <p className="font-black text-xl">${((item?.price || 0) * (item?.quantity || 0)).toFixed(2)}</p>
                             <p className="text-[10px] text-muted-foreground mt-1">${item?.price?.toFixed(2)} each</p>
                          </div>
                       </div>
                    </div>
                  ))}
               </div>
            </Card>
          </div>

          {/* Right Column: Order Summary */}
          <div className="space-y-8">
            <Card className="border-none shadow-2xl bg-primary text-primary-foreground rounded-[2.5rem] overflow-hidden sticky top-24">
               <CardHeader className="p-8 pb-4 border-b border-primary-foreground/10">
                  <CardTitle className="text-2xl font-black italic">Bag Summary</CardTitle>
               </CardHeader>
               <CardContent className="p-8 space-y-6">
                  <div className="space-y-4">
                     <div className="flex justify-between text-sm opacity-80 italic font-medium">
                        <span>Subtotal</span>
                        <span>${totalPrice?.toFixed(2)}</span>
                     </div>
                     <div className="flex justify-between text-sm opacity-80 italic font-medium">
                        <span>Tax (10%)</span>
                        <span>${tax?.toFixed(2)}</span>
                     </div>
                     <div className="flex justify-between text-sm opacity-80 italic font-medium">
                        <span>Delivery</span>
                        <span className="text-xs uppercase font-bold tracking-tighter bg-white/20 px-2 py-0.5 rounded-full">Complimentary</span>
                     </div>
                     <div className="pt-4 border-t border-primary-foreground/20 flex justify-between items-end">
                        <span className="text-xl font-bold">Total Amount</span>
                        <span className="text-4xl font-black italic tracking-tighter">${grandTotal?.toFixed(2)}</span>
                     </div>
                  </div>

                  <div className="pt-4 space-y-4">
                     <div className="bg-white/10 rounded-2xl p-4 flex items-center gap-4 border border-white/10">
                        <div className="bg-white p-2 rounded-lg">
                           <CreditCard className="h-5 w-5 text-primary" />
                        </div>
                        <div className="space-y-0.5">
                           <p className="text-xs font-black uppercase tracking-widest opacity-60">Payment via</p>
                           <p className="text-sm font-bold">Secure Gateway (AmarPay)</p>
                        </div>
                     </div>
                     
                     <Button 
                        onClick={handlePlaceOrder}
                        disabled={isLoading || !user?.address}
                        className="w-full bg-white text-primary hover:bg-white/90 rounded-2xl h-16 font-black text-xl shadow-2xl transition-all active:scale-95 group"
                     >
                        {isLoading ? (
                          <>
                            <Loader2 className="mr-3 h-6 w-6 animate-spin" />
                            Initiating...
                          </>
                        ) : (
                          <>
                            Confirm & Pay
                            <CreditCard className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform" />
                          </>
                        )}
                     </Button>
                     <p className="text-[10px] text-center opacity-60 italic font-medium uppercase tracking-widest">
                        Encrypted & Highly Secure Transaction
                     </p>
                  </div>
               </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
