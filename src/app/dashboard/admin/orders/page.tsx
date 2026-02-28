"use client";

import { useState } from "react";
import { 
  useGetAllOrdersQuery, 
  useUpdateOrderMutation 
} from "@/redux/api/orderApi";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { 
  ShoppingBag, 
  Search, 
  Filter, 
  MoreHorizontal, 
  CheckCircle2, 
  Clock, 
  XCircle, 
  Truck,
  CreditCard,
  User as UserIcon
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const ORDER_STATUSES = [
  "PENDING",
  "UNSHIPPED",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
  "REFUNDED",
];

const PAYMENT_STATUSES = [
  "PENDING",
  "PAID",
  "FAILED",
  "SUCCEEDED",
  "REFUNDED",
  "CANCELED",
];

export default function AdminOrdersPage() {
  const [filter, setFilter] = useState<string>("ALL");
  const { data: ordersResponse, isLoading } = useGetAllOrdersQuery(
    filter !== "ALL" ? { status: filter } : {}
  );
  const [updateOrder, { isLoading: isUpdating }] = useUpdateOrderMutation();

  const orders = ordersResponse?.data || [];

  const handleStatusUpdate = async (id: string, field: "status" | "paymentStatus", value: string) => {
    try {
      await updateOrder({
        id,
        data: { [field]: value },
      }).unwrap();
      toast.success(`Order ${field} updated to ${value}`);
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to update order");
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "DELIVERED": return <CheckCircle2 className="h-3 w-3" />;
      case "SHIPPED": return <Truck className="h-3 w-3" />;
      case "PENDING": return <Clock className="h-3 w-3" />;
      case "CANCELLED": return <XCircle className="h-3 w-3" />;
      default: return <Clock className="h-3 w-3" />;
    }
  };

  const statusColors: Record<string, string> = {
    PENDING: "bg-amber-500/10 text-amber-500 border-amber-500/20",
    UNSHIPPED: "bg-blue-500/10 text-blue-500 border-blue-500/20",
    SHIPPED: "bg-purple-500/10 text-purple-500 border-purple-500/20",
    DELIVERED: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
    CANCELLED: "bg-rose-500/10 text-rose-500 border-rose-500/20",
    REFUNDED: "bg-slate-500/10 text-slate-500 border-slate-500/20",
  };

  const paymentColors: Record<string, string> = {
    PAID: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
    SUCCEEDED: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
    PENDING: "bg-amber-500/10 text-amber-500 border-amber-500/20",
    FAILED: "bg-rose-500/10 text-rose-500 border-rose-500/20",
    CANCELED: "bg-rose-500/10 text-rose-500 border-rose-500/20",
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Orders Management</h1>
          <p className="text-muted-foreground mt-1 font-medium italic">
            Monitor and fulfill your customer's culinary desires.
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input 
              placeholder="Search by Transaction ID..." 
              className="pl-10 pr-4 py-2 rounded-xl bg-card border border-border/50 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all w-64 text-sm"
            />
          </div>
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger className="w-[180px] rounded-xl border-border/50 bg-card">
              <Filter className="h-4 w-4 mr-2 text-primary" />
              <SelectValue placeholder="Filter Status" />
            </SelectTrigger>
            <SelectContent className="rounded-xl border-border/50">
              <SelectItem value="ALL">All Orders</SelectItem>
              {ORDER_STATUSES.map(status => (
                <SelectItem key={status} value={status}>{status}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <Card className="border-none shadow-2xl bg-card/40 backdrop-blur-xl overflow-hidden group">
        <CardHeader className="border-b border-border/50 bg-muted/20 px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-lg">
              <ShoppingBag className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-xl">Active Orders</CardTitle>
              <CardDescription>A real-time overview of all transactions and shipments.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/10">
              <TableRow className="hover:bg-transparent border-border/50">
                <TableHead className="w-[120px] font-bold uppercase text-[10px] tracking-widest pl-8 py-4">Transaction ID</TableHead>
                <TableHead className="font-bold uppercase text-[10px] tracking-widest">Customer</TableHead>
                <TableHead className="font-bold uppercase text-[10px] tracking-widest">Amount</TableHead>
                <TableHead className="font-bold uppercase text-[10px] tracking-widest">Date</TableHead>
                <TableHead className="font-bold uppercase text-[10px] tracking-widest">Order Status</TableHead>
                <TableHead className="font-bold uppercase text-[10px] tracking-widest">Payment</TableHead>
                <TableHead className="w-[80px] pr-8"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <AnimatePresence mode="popLayout">
                {isLoading ? (
                  <TableRow>
                    <TableCell colSpan={7} className="h-64 text-center">
                      <div className="flex flex-col items-center justify-center gap-4 text-muted-foreground animate-pulse">
                         <div className="h-8 w-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
                         <span className="font-bold italic">Synchronizing with Kitchen...</span>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : orders.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="h-64 text-center">
                      <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground">
                         <ShoppingBag className="h-12 w-12 opacity-20" />
                         <span className="font-medium italic">No orders matching your criteria.</span>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  orders.map((order: any, index: number) => (
                    <motion.tr 
                      key={order._id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="group/row hover:bg-muted/20 transition-colors border-border/50"
                    >
                      <TableCell className="font-mono text-xs pl-8 font-bold text-primary">
                        #{order?.transactionId?.slice(-8) || order?._id?.slice(-8)}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center border border-border/50 overflow-hidden">
                             {order?.user?.avatar ? (
                               <img src={order?.user?.avatar} className="w-full h-full object-cover" />
                             ) : (
                               <UserIcon className="h-4 w-4 text-muted-foreground" />
                             )}
                          </div>
                          <div className="flex flex-col">
                            <span className="text-sm font-bold">{order?.user?.name || "Guest"}</span>
                            <span className="text-[10px] text-muted-foreground truncate max-w-[120px]">{order?.user?.email}</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="text-sm font-bold">${order?.grandAmount?.toFixed(2)}</span>
                          <span className="text-[10px] text-muted-foreground italic">{order?.foods?.length || 0} items</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2 text-xs font-medium">
                          <span>{order?.createdAt ? new Date(order?.createdAt).toLocaleDateString() : "N/A"}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Select 
                          defaultValue={order?.status} 
                          onValueChange={(val) => handleStatusUpdate(order?._id, "status", val)}
                          disabled={isUpdating}
                        >
                          <SelectTrigger className={cn(
                            "h-8 rounded-full border-none px-3 font-bold text-[10px] transition-all",
                            statusColors[order?.status || "PENDING"]
                          )}>
                            <div className="flex items-center gap-2">
                              {getStatusIcon(order?.status || "PENDING")}
                              <SelectValue />
                            </div>
                          </SelectTrigger>
                          <SelectContent className="rounded-xl border-none shadow-xl">
                            {ORDER_STATUSES.map(status => (
                              <SelectItem key={status} value={status} className="text-[10px] font-bold">
                                {status}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell>
                         <Select 
                          defaultValue={order?.paymentStatus} 
                          onValueChange={(val) => handleStatusUpdate(order?._id, "paymentStatus", val)}
                          disabled={isUpdating}
                        >
                          <SelectTrigger className={cn(
                            "h-7 rounded-full border-none px-3 font-bold text-[9px] transition-all uppercase tracking-tighter",
                            paymentColors[order?.paymentStatus || "PENDING"] || "bg-muted text-muted-foreground"
                          )}>
                            <div className="flex items-center gap-1.5">
                              <CreditCard className="h-2.5 w-2.5" />
                              <SelectValue />
                            </div>
                          </SelectTrigger>
                          <SelectContent className="rounded-xl border-none shadow-xl">
                            {PAYMENT_STATUSES.map(status => (
                              <SelectItem key={status} value={status} className="text-[9px] font-bold">
                                {status}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell className="pr-8">
                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full hover:bg-primary/10 hover:text-primary opacity-0 group-hover/row:opacity-100 transition-all">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </motion.tr>
                  )
                ))}
              </AnimatePresence>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
