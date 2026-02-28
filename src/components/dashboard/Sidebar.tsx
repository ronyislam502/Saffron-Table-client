"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Users, 
  UtensilsCrossed, 
  Settings, 
  LogOut, 
  PieChart,
  User as UserIcon,
  Heart,
  History,
  Plus,
  Package,
  Calendar,
  Mail,
  MessageSquare,
  BookOpen
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { logout, useCurrentUser } from "@/redux/features/authSlice";
import { toast } from "sonner";
import Cookies from "js-cookie";

const adminLinks = [
  { label: "Overview", href: "/dashboard/admin", icon: LayoutDashboard },
  { label: "Inventory", href: "/dashboard/admin/inventory", icon: Package },
  { label: "Add Dish", href: "/dashboard/admin/add-dish", icon: Plus },
  { label: "Manage Blogs", href: "/dashboard/admin/blogs", icon: BookOpen },
  { label: "Orders", href: "/dashboard/admin/orders", icon: ShoppingBag },
  { label: "Reservations", href: "/dashboard/admin/reservations", icon: Calendar },
  { label: "Messages", href: "/dashboard/admin/messages", icon: Mail },
  { label: "Customer Chat", href: "/dashboard/admin/chat", icon: MessageSquare },
  { label: "Customers", href: "/dashboard/admin/customers", icon: Users },
  { label: "Analytics", href: "/dashboard/admin/analytics", icon: PieChart },
];

const userLinks = [
  { label: "Dashboard", href: "/dashboard/user", icon: LayoutDashboard },
  { label: "My Profile", href: "/dashboard/user/profile", icon: UserIcon },
  { label: "Order History", href: "/dashboard/user/orders", icon: History },
  { label: "Reservations", href: "/dashboard/user/reservations", icon: Calendar },
  { label: "Support Chat", href: "/dashboard/user/chat", icon: MessageSquare },
  { label: "Support Concierge", href: "/dashboard/user/contact", icon: Mail },
  { label: "Favorites", href: "/dashboard/user/favorites", icon: Heart },
  { label: "Settings", href: "/dashboard/user/settings", icon: Settings },
];

export function DashboardSidebar() {
  const pathname = usePathname();
  const user = useAppSelector(useCurrentUser);
  const dispatch = useAppDispatch();

  const links = user?.role?.toLowerCase() === "admin" ? adminLinks : userLinks;

  const handleLogout = () => {
    dispatch(logout());
    localStorage.removeItem("accessToken");
    localStorage.removeItem("user");
    Cookies.remove("accessToken");
    toast.success("Logged out successfully");
  };

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-card border-r border-border/50 flex flex-col z-50">
      {/* Sidebar Header */}
      <div className="p-6">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="h-10 w-10 relative group-hover:scale-110 transition-transform duration-300">
            <img src="/images/branding/logo.png" alt="Saffron Table Logo" className="h-full w-full object-contain" />
          </div>
          <span className="text-xl font-bold tracking-tight">
            Saffron <span className="text-primary italic">Table</span>
          </span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-grow px-4 space-y-2 py-4">
        <div className="mb-4">
          <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground px-4 mb-2">
            Main Menu
          </p>
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group",
                  isActive 
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" 
                    : "hover:bg-muted text-muted-foreground hover:text-foreground"
                )}
              >
                <Icon className={cn(
                  "h-5 w-5",
                  isActive ? "text-primary-foreground" : "group-hover:text-primary"
                )} />
                <span className="font-medium">{link.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Sidebar Footer */}
      <div className="p-4 mt-auto border-t border-border/50">
        <div className="flex items-center gap-3 px-2 mb-4">
          <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
            <span className="text-primary font-bold">{user?.name?.charAt(0) || "U"}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold truncate max-w-[120px]">{user?.name || "User"}</span>
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground">{user?.role || "Customer"}</span>
          </div>
        </div>
        <Button 
          variant="outline" 
          onClick={handleLogout}
          className="w-full rounded-xl border-destructive/20 text-destructive hover:bg-destructive hover:text-destructive-foreground transition-all duration-300"
        >
          <LogOut className="h-4 w-4 mr-2" />
          Sign Out
        </Button>
      </div>
    </aside>
  );
}
