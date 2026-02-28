"use client";

import { useGetMyOrdersQuery } from "@/redux/api/orderApi";
import { useAppSelector } from "@/redux/hooks";
import { useCurrentUser } from "@/redux/features/authSlice";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ShoppingBag, 
  Clock, 
  CreditCard, 
  Receipt, 
  ArrowRight,
  Loader2,
  ChevronRight,
  ExternalLink,
  MessageSquarePlus
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { ReviewModal } from "@/components/dashboard/ReviewModal";

export default function UserOrdersPage() {
  const user = useAppSelector(useCurrentUser);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);

  const { data: ordersResponse, isLoading } = useGetMyOrdersQuery(
    { email: user?.email || "" },
    { skip: !user?.email }
  );

  const orders = ordersResponse?.data || [];

  const handleOpenReview = (order: any) => {
    setSelectedOrder(order);
    setIsReviewModalOpen(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "DELIVERED": return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
      case "CANCELLED": return "bg-rose-500/10 text-rose-500 border-rose-500/20";
      case "PENDING": return "bg-amber-500/10 text-amber-500 border-amber-500/20";
      case "SHIPPED": return "bg-blue-500/10 text-blue-500 border-blue-500/20";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case "PAID": return "bg-emerald-500/10 text-emerald-500";
      case "UNPAID": return "bg-rose-500/10 text-rose-500";
      case "REFUNDED": return "bg-amber-500/10 text-amber-500";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="bg-primary/10 p-3 rounded-2xl">
            <Receipt className="h-8 w-8 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Order History</h1>
            <p className="text-muted-foreground mt-1 font-medium italic">
              Your personal record of culinary experiences.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
           <Badge variant="outline" className="rounded-full px-4 py-1.5 font-bold text-[10px] uppercase tracking-widest border-primary/20 bg-primary/5 text-primary">
             Total Orders: {orders.length}
           </Badge>
        </div>
      </div>

      <Card className="border-none shadow-2xl bg-card/40 backdrop-blur-xl overflow-hidden">
        <CardHeader className="border-b border-border/50 bg-muted/20 px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg">Recent Transactions</CardTitle>
              <CardDescription>Track status and delivery progress of your orders.</CardDescription>
            </div>
            <Button variant="outline" size="sm" className="rounded-xl font-bold text-xs border-border/50">
              Export PDF
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-20 flex flex-col items-center justify-center gap-4">
              <Loader2 className="h-10 w-10 text-primary animate-spin" />
              <p className="text-sm font-bold text-muted-foreground animate-pulse uppercase tracking-widest">Retrieving History...</p>
            </div>
          ) : orders.length > 0 ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-muted/30">
                  <TableRow className="hover:bg-transparent border-border/50">
                    <TableHead className="w-[200px] px-8 font-bold text-muted-foreground uppercase text-[10px] tracking-widest">Transaction ID</TableHead>
                    <TableHead className="font-bold text-muted-foreground uppercase text-[10px] tracking-widest">Dish Summary</TableHead>
                    <TableHead className="font-bold text-muted-foreground uppercase text-[10px] tracking-widest">Date</TableHead>
                    <TableHead className="font-bold text-muted-foreground uppercase text-[10px] tracking-widest text-center">Order Status</TableHead>
                    <TableHead className="font-bold text-muted-foreground uppercase text-[10px] tracking-widest text-center">Payment</TableHead>
                    <TableHead className="font-bold text-muted-foreground uppercase text-[10px] tracking-widest text-right">Amount</TableHead>
                    <TableHead className="px-8"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {orders.map((order: any, idx: number) => (
                    <motion.tr 
                      key={order._id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="border-border/50 hover:bg-muted/20 transition-colors group cursor-pointer"
                    >
                      <TableCell className="px-8 font-mono text-xs font-bold text-primary">
                        #{order?.transactionId?.slice(-12).toUpperCase() || order?._id?.slice(-12).toUpperCase()}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-xl bg-muted overflow-hidden border border-border/50">
                             {order?.foods?.[0]?.food?.image ? (
                               <img src={order?.foods?.[0]?.food?.image} className="w-full h-full object-cover" />
                             ) : (
                               <ShoppingBag className="p-2 text-muted-foreground" />
                             )}
                          </div>
                          <div className="flex flex-col">
                            <span className="text-sm font-bold truncate max-w-[150px]">
                              {order?.foods?.[0]?.food?.name || "Group Order"}
                            </span>
                            <span className="text-[10px] text-muted-foreground font-medium">
                              {order?.foods?.length || 0} items in total
                            </span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm font-medium">
                        {order?.createdAt ? new Date(order?.createdAt).toLocaleDateString(undefined, {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        }) : "N/A"}
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge className={cn("rounded-full font-bold text-[9px] uppercase tracking-tighter px-3", getStatusColor(order?.status || "PENDING"))}>
                          {order?.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-center">
                         <div className={cn("inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-tighter", getPaymentStatusColor(order?.paymentStatus || "PENDING"))}>
                            <CreditCard className="h-3 w-3" />
                            {order?.paymentStatus}
                         </div>
                      </TableCell>
                      <TableCell className="text-right font-black text-sm">
                        ${order?.grandAmount?.toFixed(2)}
                      </TableCell>
                      <TableCell className="px-8 text-right">
                        <div className="flex items-center justify-end gap-2">
                           {order.status === "DELIVERED" && (
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className="h-8 gap-2 rounded-lg font-bold text-xs hover:bg-primary/10 hover:text-primary transition-all"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleOpenReview(order);
                                }}
                              >
                                <MessageSquarePlus className="h-4 w-4" />
                                Review
                              </Button>
                           )}
                           {order.invoiceLink && (
                             <Button 
                               asChild
                               variant="ghost" 
                               size="icon" 
                               className="h-8 w-8 rounded-full hover:bg-primary/10 hover:text-primary transition-all"
                               title="Download Invoice"
                             >
                               <a href={order.invoiceLink} target="_blank" rel="noopener noreferrer">
                                 <Receipt className="h-4 w-4" />
                               </a>
                             </Button>
                           )}
                           <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full hover:bg-primary/10 hover:text-primary transition-all">
                              <ExternalLink className="h-4 w-4" />
                           </Button>
                        </div>
                      </TableCell>
                    </motion.tr>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="p-20 flex flex-col items-center justify-center text-center space-y-6">
              <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center animate-bounce">
                <ShoppingBag className="h-8 w-8 text-muted-foreground" />
              </div>
              <div>
                <h3 className="text-xl font-bold">No orders found</h3>
                <p className="text-muted-foreground max-w-xs mt-2 italic">
                  It looks like you haven't started your culinary journey with us yet.
                </p>
              </div>
              <Link href="/">
                <Button className="rounded-xl font-bold bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20">
                  Browse Menu <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Helpful Tips / Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
         <Card className="border-none bg-emerald-500/5 border border-emerald-500/10 p-6 rounded-3xl">
            <div className="flex gap-4">
              <div className="h-12 w-12 rounded-2xl bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                 <Clock className="h-6 w-6 text-white" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-emerald-700">Need Help?</h4>
                <p className="text-sm text-emerald-600/80 mt-1 leading-relaxed">
                  Our delivery tracking is live! If you're experiencing delays, contact our 24/7 concierge for immediate assistance.
                </p>
                <Link href="/contact" className="inline-flex items-center gap-2 text-emerald-700 font-bold text-xs mt-4 hover:underline">
                  Support Center <ChevronRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
         </Card>
         <Card className="border-none bg-primary/5 border border-primary/10 p-6 rounded-3xl">
            <div className="flex gap-4">
              <div className="h-12 w-12 rounded-2xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
                 <ShoppingBag className="h-6 w-6 text-white" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-primary">Reward Points</h4>
                <p className="text-sm text-primary/70 mt-1 leading-relaxed">
                  Every order earns you SAVOR points! You currently have <span className="font-bold text-amber-600">450 points</span> ready to be redeemed.
                </p>
                <Link href="/rewards" className="inline-flex items-center gap-2 text-primary font-bold text-xs mt-4 hover:underline">
                  Redeem Rewards <ChevronRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
         </Card>
      </div>

      {selectedOrder && (
        <ReviewModal 
          order={selectedOrder} 
          isOpen={isReviewModalOpen} 
          onClose={() => setIsReviewModalOpen(false)} 
        />
      )}
    </div>
  );
}
