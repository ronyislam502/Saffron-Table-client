"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  ShoppingBag, 
  Heart, 
  Clock, 
  User as UserIcon,
  Star,
  MapPin,
  Mail,
  Phone
} from "lucide-react";
import { useAppSelector } from "@/redux/hooks";
import { useCurrentUser } from "@/redux/features/authSlice";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useGetUserStatsQuery } from "@/redux/api/dashboardApi";
import { useGetMyOrdersQuery } from "@/redux/api/orderApi";

export default function UserDashboardPage() {
  const user = useAppSelector(useCurrentUser);
  
  const { data: userStatsResponse, isLoading: isStatsLoading } = useGetUserStatsQuery(
    { email: user?.email || "" },
    { skip: !user?.email }
  );
  
  const { data: myOrdersResponse, isLoading: isOrdersLoading } = useGetMyOrdersQuery(
    { email: user?.email || "", limit: 5 },
    { skip: !user?.email }
  );

  const userStats = userStatsResponse?.data;
  const recentOrders = myOrdersResponse?.data;

  console.log("UserDashboard: State", {
    user,
    userStats,
    recentOrders,
    isStatsLoading,
    isOrdersLoading
  });

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Profile</h1>
          <p className="text-muted-foreground mt-1">
            Manage your personal information, orders, and favorites.
          </p>
        </div>
        <Badge variant="outline" className="w-fit px-4 py-1.5 rounded-full border-primary/20 bg-primary/5 text-primary font-bold text-xs uppercase tracking-widest">
           Membership: Premium
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* User Info Card */}
        <Card className="lg:col-span-1 border-none shadow-lg bg-card/50 backdrop-blur-sm p-6 flex flex-col items-center text-center">
          <div className="h-32 w-32 rounded-full bg-primary/10 border-4 border-background shadow-xl flex items-center justify-center mb-6 relative group overflow-hidden">
            <UserIcon className="h-16 w-16 text-primary/40 group-hover:scale-110 transition-transform duration-500" />
            <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
               <span className="text-[10px] font-bold text-primary uppercase">Change</span>
            </div>
          </div>
          <h2 className="text-xl font-bold">{user?.name}</h2>
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-medium mb-6">Loyal Customer</p>
          
          <div className="w-full space-y-4">
            <div className="flex items-center gap-3 text-left p-3 rounded-xl bg-muted/30 group hover:bg-muted transition-colors">
              <Mail className="h-4 w-4 text-primary" />
              <div className="flex flex-col">
                <span className="text-[10px] uppercase font-bold text-muted-foreground">Email</span>
                <span className="text-sm font-medium truncate">{user?.email}</span>
              </div>
            </div>
            <div className="flex items-center gap-3 text-left p-3 rounded-xl bg-muted/30 group hover:bg-muted transition-colors">
              <Phone className="h-4 w-4 text-primary" />
              <div className="flex flex-col">
                <span className="text-[10px] uppercase font-bold text-muted-foreground">Phone</span>
                <span className="text-sm font-medium">{user?.phone || "+1 (555) 000-0000"}</span>
              </div>
            </div>
            <div className="flex items-center gap-3 text-left p-3 rounded-xl bg-muted/30 group hover:bg-muted transition-colors">
              <MapPin className="h-4 w-4 text-primary" />
              <div className="flex flex-col">
                <span className="text-[10px] uppercase font-bold text-muted-foreground">Default Address</span>
                <span className="text-sm font-medium">
                  {user?.address ? `${user?.address?.street}, ${user?.address?.city}` : "Not provided"}
                </span>
              </div>
            </div>
          </div>
        </Card>

        {/* User Stats & Activity */}
        <div className="lg:col-span-2 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { 
                label: "Total Orders", 
                value: userStats?.categoryWise?.reduce((acc: number, item: any) => acc + (item?.totalOrders || 0), 0) || "0", 
                icon: ShoppingBag, 
                color: "text-blue-500", 
                bg: "bg-blue-500/10" 
              },
              { label: "Total Spend", value: `$${userStats?.totalSpend?.toFixed(2) || "0.00"}`, icon: Star, color: "text-amber-500", bg: "bg-amber-500/10" },
              { label: "Total Tax Paid", value: `$${userStats?.totalTax?.toFixed(2) || "0.00"}`, icon: Star, color: "text-rose-500", bg: "bg-rose-500/10" },
            ].map((stat) => (
              <Card key={stat.label} className="border-none shadow-md bg-card/50 backdrop-blur-sm p-4 group hover:shadow-lg transition-all">
                <div className="flex items-center gap-4">
                  <div className={`${stat.bg} p-3 rounded-xl group-hover:rotate-12 transition-transform`}>
                    <stat.icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">{stat.label}</p>
                    <p className="text-xl font-bold">{isStatsLoading ? "..." : stat.value}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <Card className="border-none shadow-lg bg-card/50 backdrop-blur-sm p-6 font-bold">
            <CardHeader className="px-0 pt-0 flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                Recent Orders
              </CardTitle>
              <button className="text-[10px] uppercase tracking-widest text-primary hover:underline font-bold">View All</button>
            </CardHeader>
            <div className="space-y-4">
              {isOrdersLoading ? (
                <div className="p-8 text-center text-muted-foreground animate-pulse">Syncing with our kitchen...</div>
              ) : (recentOrders && recentOrders.length > 0) ? (
                recentOrders.map((order: any) => (
                  <div key={order._id} className="flex items-center justify-between p-4 rounded-2xl bg-muted/20 hover:bg-muted/40 transition-colors cursor-pointer group">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-xl bg-muted overflow-hidden flex items-center justify-center">
                         {order?.foods?.[0]?.food?.image ? (
                           <img 
                            src={order?.foods?.[0]?.food?.image} 
                            alt="dish" 
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                           />
                         ) : (
                           <ShoppingBag className="h-6 w-6 text-muted-foreground" />
                         )}
                      </div>
                      <div>
                        <p className="text-sm font-bold truncate max-w-[200px]">
                          {order?.foods?.[0]?.food?.name || "Multiple Items"}
                          {(order?.foods?.length || 0) > 1 ? ` + ${(order?.foods?.length || 0) - 1} more` : ""}
                        </p>
                        <p className="text-[10px] text-muted-foreground uppercase tracking-wider">
                          ID: #{order?.transactionId?.slice(-8) || order?._id?.slice(-8)} | {order?.createdAt ? new Date(order?.createdAt).toLocaleDateString() : "N/A"}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold">${order?.grandAmount?.toFixed(2)}</p>
                      <Badge className={cn(
                        "hover:bg-opacity-20 border-none text-[9px] px-2 py-0",
                        order?.status === "DELIVERED" ? "bg-emerald-500/10 text-emerald-500" :
                        order?.status === "CANCELLED" ? "bg-rose-500/10 text-rose-500" : "bg-amber-500/10 text-amber-500"
                      )}>
                        {order?.status}
                      </Badge>
                    </div>
                  </div>
                )
              )) : (
                <div className="p-8 text-center text-muted-foreground italic font-medium">No orders yet. Ready to taste something amazing?</div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
