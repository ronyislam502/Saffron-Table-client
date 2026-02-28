"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  DollarSign, 
  Users, 
  ShoppingBag, 
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Utensils,
  Clock,
  MoreVertical,
  ChevronRight
} from "lucide-react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from "recharts";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";



import { useGetAdminStatsQuery, useGetTopFoodsQuery } from "@/redux/api/dashboardApi";
import { useGetAllOrdersQuery } from "@/redux/api/orderApi";
import { useGetAllUsersQuery } from "@/redux/api/userApi";

export default function AdminDashboardPage() {
  const [mounted, setMounted] = useState(false);
  const [timeFilter, setTimeFilter] = useState("daily");

  const { data: adminStatsResponse, isLoading: isAdminStatsLoading } = useGetAdminStatsQuery({});
  const { data: topFoodsResponse, isLoading: isTopFoodsLoading } = useGetTopFoodsQuery(timeFilter);
  const { data: ordersResponse, isLoading: isOrdersLoading } = useGetAllOrdersQuery({ limit: 5, sort: "-createdAt" });
  const { data: usersResponse, isLoading: isUsersLoading } = useGetAllUsersQuery({});

  const adminStats = adminStatsResponse?.data;
  const topFoods = topFoodsResponse?.data;
  const recentOrders = ordersResponse?.data;
  const totalUsers = usersResponse?.meta?.total || 0;

  useEffect(() => {
    console.log("AdminDashboard: API Data", { 
      adminStats, 
      topFoods, 
      recentOrders, 
      totalUsers,
      isAdminStatsLoading,
      isTopFoodsLoading,
      isOrdersLoading,
      isUsersLoading
    });
  }, [adminStats, topFoods, recentOrders, totalUsers, isAdminStatsLoading, isTopFoodsLoading, isOrdersLoading, isUsersLoading]);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const revenueData = adminStats?.dailyRevenue?.map((item: any) => ({
    name: `${item?._id?.day}/${item?._id?.month}`,
    revenue: item?.totalRevenue,
    orders: item?.totalRevenue, // Adjusting if orders count is needed
  })) || [];

  const stats = [
    {
      title: "Total Revenue",
      value: `$${adminStats?.revenueData?.totalRevenue?.toLocaleString() || "0"}`,
      description: "+20.1% from last month",
      icon: DollarSign,
      trend: "up",
      color: "from-[#10b981] to-[#34d399]",
      bg: "bg-emerald-500/10"
    },
    {
      title: "Total Customers",
      value: totalUsers.toLocaleString(),
      description: "+180.1% from last month",
      icon: Users,
      trend: "up",
      color: "from-[#3b82f6] to-[#60a5fa]",
      bg: "bg-blue-500/10"
    },
    {
      title: "Active Orders",
      value: (adminStats?.orderStatusCounts?.PENDING || 0) + (adminStats?.orderStatusCounts?.UNSHIPPED || 0),
      description: "+19.2% from last hour",
      icon: ShoppingBag,
      trend: "up",
      color: "from-[#f59e0b] to-[#fbbf24]",
      bg: "bg-amber-500/10"
    },
    {
      title: "Delivered",
      value: adminStats?.orderStatusCounts?.DELIVERED || 0,
      description: "-4% from last week",
      icon: TrendingUp,
      trend: "down",
      color: "from-[#ef4444] to-[#f87171]",
      bg: "bg-rose-500/10"
    },
  ];

  return (
    <div className="space-y-8 pb-8">
      {/* Header Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col md:flex-row md:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
            Dashboard Overview
          </h1>
          <p className="text-muted-foreground mt-2 flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            Live metrics from your restaurant ecosystem
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="rounded-xl border-border/50 bg-card/30 backdrop-blur-md">
            Download Report
          </Button>
          <Button className="rounded-xl shadow-lg shadow-primary/20 bg-primary hover:bg-primary/90 transition-all">
            Add New Dish
          </Button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat: any, index: number) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <Card className="border-none shadow-xl bg-card/40 backdrop-blur-xl overflow-hidden group relative">
              <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${stat.color} opacity-5 blur-2xl group-hover:opacity-10 transition-opacity`} />
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-semibold tracking-wide text-muted-foreground/80">
                  {stat.title}
                </CardTitle>
                <div className={`${stat.bg} p-2.5 rounded-xl group-hover:rotate-6 transition-all duration-300`}>
                  <stat.icon className={`h-5 w-5 bg-gradient-to-r ${stat.color} bg-clip-text`} style={{ color: 'transparent', fill: 'currentColor' }} />
                  <stat.icon className={`h-5 w-5 absolute opacity-0`} /> {/* Fallback or refined icon logic */}
                  {/* Re-rendering icon clearly without gradient clip for simplicity in first pass */}
                  <stat.icon className={`h-5 w-5 ${stat.color.split(' ')[0].replace('from-', 'text-')}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold tracking-tight">{stat.value}</div>
                <div className="flex items-center gap-2 mt-2">
                  <div className={cn(
                    "flex items-center text-[10px] font-bold px-1.5 py-0.5 rounded-md",
                    stat.trend === "up" ? "bg-emerald-500/10 text-emerald-500" : "bg-rose-500/10 text-rose-500"
                  )}>
                    {stat.trend === "up" ? <ArrowUpRight className="h-3 w-3 mr-0.5" /> : <ArrowDownRight className="h-3 w-3 mr-0.5" />}
                    {stat.trend === "up" ? "12%" : "4%"}
                  </div>
                  <p className="text-xs text-muted-foreground font-medium">
                    vs last month
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Main Charts & Popular Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Revenue Chart */}
        <motion.div 
          className="lg:col-span-2"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="border-none shadow-2xl bg-card/30 backdrop-blur-2xl h-full">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-xl font-bold">Revenue Performance</CardTitle>
                <CardDescription>Daily financial trajectory for this month</CardDescription>
              </div>
              <select className="bg-muted/50 border-none rounded-lg text-xs font-bold p-2 outline-none">
                <option>Daily</option>
              </select>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="h-[350px] w-full">
                {isAdminStatsLoading ? (
                  <div className="h-full w-full flex items-center justify-center">Loading...</div>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={revenueData}>
                      <defs>
                        <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                      <XAxis 
                        dataKey="name" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fill: '#888', fontSize: 12 }} 
                        dy={10}
                      />
                      <YAxis 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fill: '#888', fontSize: 12 }} 
                      />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'rgba(23, 23, 23, 0.8)', 
                          borderColor: 'rgba(255,255,255,0.1)',
                          borderRadius: '12px',
                          backdropFilter: 'blur(10px)'
                        }}
                        itemStyle={{ color: '#fff' }}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="revenue" 
                        stroke="#ef4444" 
                        strokeWidth={3}
                        fillOpacity={1} 
                        fill="url(#colorRev)" 
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Popular Dishes */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Card className="border-none shadow-2xl bg-card/30 backdrop-blur-2xl h-full group">
            <CardHeader>
              <CardTitle className="text-xl font-bold flex items-center justify-between">
                Popular Dishes
                <Utensils className="h-5 w-5 text-primary group-hover:rotate-12 transition-transform" />
              </CardTitle>
              <CardDescription>Highest velocity menu items</CardDescription>
              <select 
                value={timeFilter}
                onChange={(e) => setTimeFilter(e.target.value)}
                className="mt-2 bg-muted/30 border-none rounded-lg text-[10px] font-bold p-1.5 outline-none w-fit"
              >
                <option value="daily">Today</option>
                <option value="weekly">This Week</option>
                <option value="monthly">This Month</option>
                <option value="yearly">This Year</option>
              </select>
            </CardHeader>
            <CardContent className="space-y-6 pt-2">
              {isTopFoodsLoading ? (
                <div className="space-y-4">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="h-10 w-full bg-muted/20 animate-pulse rounded-lg" />
                  ))}
                </div>
              ) : topFoods?.slice(0, 5).map((dish: any, i: number) => (
                <div key={dish?.foodName} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold truncate max-w-[150px]">{dish?.foodName}</span>
                    <span className="text-xs font-bold text-primary">{dish?.totalQuantity} orders</span>
                  </div>
                  <div className="h-1.5 w-full bg-muted/30 rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: `${Math.min(100, (dish?.totalQuantity / (topFoods?.[0]?.totalQuantity || 1)) * 100)}%` }} />
                  </div>
                </div>
              ))}
              <Button variant="ghost" className="w-full mt-4 group/btn rounded-xl hover:bg-primary/10 hover:text-primary font-bold transition-all">
                Full Menu Stats
                <ChevronRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Bottom section: Recent Orders */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
      >
        <Card className="border-none shadow-2xl bg-card/30 backdrop-blur-2xl overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-xl font-bold">Recent Orders</CardTitle>
              <CardDescription>Manage your incoming customer transmissions</CardDescription>
            </div>
            <Button variant="outline" size="sm" className="rounded-xl font-bold border-border/50">View All</Button>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              {isOrdersLoading ? (
                <div className="p-8 text-center text-muted-foreground font-medium animate-pulse">
                  Syncing with kitchen systems...
                </div>
              ) : (
                <table className="w-full text-left">
                  <thead className="bg-muted/30">
                    <tr className="text-xs uppercase tracking-widest text-muted-foreground font-bold">
                      <th className="px-6 py-4">Order ID</th>
                      <th className="px-6 py-4">Customer</th>
                      <th className="px-6 py-4">Total</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/10">
                    {recentOrders?.map((order: any) => (
                      <tr key={order?._id} className="text-sm group hover:bg-muted/20 transition-colors">
                        <td className="px-6 py-4 font-bold">{order?.transactionId?.slice(-8) || order?._id?.slice(-8)}</td>
                        <td className="px-6 py-4 font-medium">{order?.user?.name || "Guest"}</td>
                        <td className="px-6 py-4 font-bold">${order?.grandAmount}</td>
                        <td className="px-6 py-4">
                          <span className={cn(
                            "px-3 py-1 rounded-full text-[10px] font-extrabold uppercase",
                            order?.status === "DELIVERED" ? "bg-emerald-500/10 text-emerald-500" :
                            order?.status === "SHIPPED" ? "bg-blue-500/10 text-blue-500" :
                            order?.status === "CANCELLED" ? "bg-rose-500/10 text-rose-500" : "bg-amber-500/10 text-amber-500"
                          )}>
                            {order?.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                    {(!recentOrders || recentOrders.length === 0) && (
                      <tr>
                        <td colSpan={5} className="px-6 py-8 text-center text-muted-foreground italic">
                          No recent orders found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
