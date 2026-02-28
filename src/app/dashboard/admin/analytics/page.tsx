"use client";

import { useState, useMemo } from "react";
import { useGetAdminStatsQuery } from "@/redux/api/dashboardApi";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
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
  Cell,
  PieChart,
  Pie,
  Legend
} from "recharts";
import { 
  TrendingUp, 
  DollarSign, 
  ShoppingBag, 
  Users, 
  PieChart as PieChartIcon,
  ArrowUpRight,
  ArrowDownRight,
  Utensils,
  CalendarDays
} from "lucide-react";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const CHART_COLORS = [
  "#f97316", // orange
  "#8b5cf6", // purple
  "#06b6d4", // cyan
  "#10b981", // emerald
  "#f43f5e", // rose
  "#eab308", // yellow
];

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState<string>("monthly");
  const { data: statsResponse, isLoading } = useGetAdminStatsQuery({});

  const stats = statsResponse?.data || {};

  const revenueData = useMemo(() => {
    const rawData = stats[`${timeRange}Revenue`] || [];
    return rawData.map((item: any) => ({
      name: timeRange === "daily" 
        ? `${item?._id?.day}/${item?._id?.month}` 
        : timeRange === "monthly" 
          ? `${item?._id?.month}/${item?._id?.year}`
          : `Week ${item?._id?.week}`,
      revenue: (item as any)?.totalRevenue || 0,
      progress: (item as any)?.progress || 0
    }));
  }, [stats, timeRange]);

  const categoryData = useMemo(() => {
    return (stats?.categoryWise || []).slice(0, 6).map((item: any) => ({
      name: item?.categoryName,
      value: item?.totalRevenue || 0,
      orders: item?.totalOrders || 0
    }));
  }, [stats]);

  const orderStatusData = useMemo(() => {
    const counts = stats.orderStatusCounts || {};
    return Object.entries(counts).map(([name, value]) => ({
      name,
      value
    })).filter((item: any) => item.value > 0);
  }, [stats]);

  const StatCard = ({ title, value, subValue, icon: Icon, trend }: any) => (
    <Card className="border-none shadow-xl bg-card/40 backdrop-blur-xl group hover:bg-card/60 transition-all duration-500 overflow-hidden relative">
      <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:scale-125 transition-transform duration-700">
        <Icon className="h-24 w-24" />
      </div>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{title}</CardTitle>
          <div className="p-2 rounded-lg bg-primary/10 text-primary">
            <Icon className="h-4 w-4" />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold tracking-tight">{value}</div>
        <div className="flex items-center gap-2 mt-1">
          {trend && (
             <div className={cn(
               "flex items-center text-[10px] font-bold px-1.5 py-0.5 rounded-full",
               trend > 0 ? "bg-emerald-500/10 text-emerald-500" : "bg-rose-500/10 text-rose-500"
             )}>
                {trend > 0 ? <ArrowUpRight className="h-3 w-3 mr-0.5" /> : <ArrowDownRight className="h-3 w-3 mr-0.5" />}
                {Math.abs(trend).toFixed(1)}%
             </div>
          )}
          <span className="text-[10px] text-muted-foreground font-medium italic">{subValue}</span>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Business Analytics</h1>
          <p className="text-muted-foreground mt-1 font-medium italic">
            Visualizing the pulse of your culinary empire.
          </p>
        </div>
        
        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger className="w-[180px] rounded-xl border-border/50 bg-card/40 backdrop-blur-md">
            <CalendarDays className="h-4 w-4 mr-2 text-primary" />
            <SelectValue placeholder="Select Range" />
          </SelectTrigger>
          <SelectContent className="rounded-xl border-border/50">
            <SelectItem value="daily">Daily View</SelectItem>
            <SelectItem value="weekly">Weekly View</SelectItem>
            <SelectItem value="monthly">Monthly View</SelectItem>
            <SelectItem value="yearly">Yearly View</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Revenue" 
          value={`$${(stats?.revenueData?.totalRevenue || 0).toLocaleString()}`} 
          subValue="Gross collections"
          icon={DollarSign}
          trend={revenueData[revenueData.length-1]?.progress || 0}
        />
        <StatCard 
          title="Net Profit" 
          value={`$${(stats?.revenueData?.totalRevenueWithoutTax || 0).toLocaleString()}`} 
          subValue="Excluding taxes"
          icon={TrendingUp}
        />
        <StatCard 
          title="Total Orders" 
          value={stats?.revenueData?.totalOrders || 0} 
          subValue="Successful checkout"
          icon={ShoppingBag}
        />
        <StatCard 
          title="Processing Tax" 
          value={`$${(stats?.revenueData?.totalTax || 0).toLocaleString()}`} 
          subValue="Gov. contribution"
          icon={PieChartIcon}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Revenue Chart */}
        <Card className="lg:col-span-2 border-none shadow-2xl bg-card/40 backdrop-blur-xl overflow-hidden group">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Revenue Performance
            </CardTitle>
            <CardDescription className="italic">Tracing your financial growth over time ({timeRange}).</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px] w-full pt-4">
            {isLoading ? (
               <div className="h-full w-full flex items-center justify-center animate-pulse">
                  <TrendingUp className="h-12 w-12 text-primary/20" />
               </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f97316" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#88888820" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 10, fill: '#888888' }} 
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 10, fill: '#888888' }}
                    tickFormatter={(val) => `$${val}`}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(23, 23, 23, 0.8)', 
                      borderRadius: '12px', 
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      backdropFilter: 'blur(10px)',
                      fontSize: '12px',
                      fontWeight: 'bold'
                    }}
                    itemStyle={{ color: '#f97316' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="revenue" 
                    stroke="#f97316" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorRev)" 
                    animationDuration={1500}
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        {/* Order Status Pie */}
        <Card className="border-none shadow-2xl bg-card/40 backdrop-blur-xl overflow-hidden">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShoppingBag className="h-5 w-5 text-primary" />
              Order Status Flow
            </CardTitle>
            <CardDescription className="italic">Breakdown of operational states.</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px] w-full pt-4">
             {isLoading ? (
               <div className="h-full w-full flex items-center justify-center animate-pulse">
                  <div className="h-32 w-32 rounded-full border-8 border-primary/10 border-t-primary/30" />
               </div>
             ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={orderStatusData}
                    cx="50%"
                    cy="45%"
                    innerRadius={70}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                    animationDuration={1500}
                  >
                    {orderStatusData.map((entry: any, index: number) => (
                      <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} stroke="none" />
                    ))}
                  </Pie>
                  <Tooltip 
                     contentStyle={{ 
                      backgroundColor: 'rgba(23, 23, 23, 0.8)', 
                      borderRadius: '12px', 
                      border: 'none',
                      fontSize: '10px'
                    }}
                  />
                  <Legend 
                    verticalAlign="bottom" 
                    align="center" 
                    iconType="circle"
                    formatter={(value) => <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{value}</span>}
                  />
                </PieChart>
              </ResponsiveContainer>
             )}
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Category Sales Bar */}
        <Card className="border-none shadow-2xl bg-card/40 backdrop-blur-xl overflow-hidden">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Utensils className="h-5 w-5 text-primary" />
              Category Performance
            </CardTitle>
            <CardDescription className="italic">Revenue contribution by culinary niche.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px] w-full pt-4 px-8 pb-8">
             <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#88888810" />
                  <XAxis type="number" hide />
                  <YAxis 
                    dataKey="name" 
                    type="category" 
                    axisLine={false} 
                    tickLine={false} 
                    width={100}
                    tick={{ fontSize: 10, fill: '#888888', fontWeight: 'bold' }}
                  />
                  <Tooltip 
                    cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }}
                    contentStyle={{ 
                      backgroundColor: 'rgba(23, 23, 23, 0.8)', 
                      borderRadius: '12px', 
                      border: 'none',
                      fontSize: '11px'
                    }}
                  />
                  <Bar 
                    dataKey="value" 
                    radius={[0, 4, 4, 0]} 
                    barSize={20}
                    animationDuration={1500}
                  >
                    {categoryData.map((entry: any, index: number) => (
                      <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
             </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Top Foods Chart */}
        <Card className="border-none shadow-2xl bg-card/40 backdrop-blur-xl overflow-hidden">
        <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-emerald-500" />
              Top Selling Dishes
            </CardTitle>
            <CardDescription className="italic">Items generating the most kitchen activity.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px] w-full pt-4">
             <div className="space-y-4 px-2 overflow-y-auto h-full scrollbar-hidden">
                {isLoading ? (
                  <div className="flex flex-col gap-4">
                    {[1, 2, 3, 4].map(i => (
                      <div key={i} className="h-12 w-full bg-muted/20 animate-pulse rounded-xl" />
                    ))}
                  </div>
                ) : (
                  (stats?.foodWise || []).slice(0, 10).map((food: any, idx: number) => (
                    <motion.div 
                      key={food?._id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex items-center justify-between p-3 rounded-2xl hover:bg-muted/30 transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center font-bold text-primary group-hover:scale-110 transition-transform">
                          {idx + 1}
                        </div>
                        <div className="flex flex-col">
                          <span className="text-sm font-bold truncate max-w-[150px]">{food?.foodName}</span>
                          <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-tighter">{food?.categoryName}</span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end">
                        <span className="text-sm font-black text-primary">${(food?.totalRevenue || 0).toLocaleString()}</span>
                        <span className="text-[10px] text-muted-foreground italic">{food?.totalOrders || 0} units sold</span>
                      </div>
                    </motion.div>
                  ))
                )}
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
