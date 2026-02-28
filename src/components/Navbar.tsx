"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, navigationMenuTriggerStyle } from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Menu, ShoppingCart, User, Utensils } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "About", href: "/about" },
];

import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { logout, useCurrentUser } from "@/redux/features/authSlice";
import { selectCartTotalQuantity } from "@/redux/features/cartSlice";
import { CartDrawer } from "./CartDrawer";
import { toast } from "sonner";
import Cookies from "js-cookie";
import { usePathname } from "next/navigation";

export function Navbar() {
  const pathname = usePathname();
  const isDashboard = pathname?.startsWith("/dashboard");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const user = useAppSelector(useCurrentUser);
  const cartTotalQuantity = useAppSelector(selectCartTotalQuantity);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (user) {
      console.log("Navbar: User found", { name: user?.name, role: user?.role, roleLower: user?.role?.toLowerCase() });
    }
  }, [user]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (isDashboard) return null;

  const handleLogout = () => {
    dispatch(logout());
    localStorage.removeItem("accessToken");
    localStorage.removeItem("user");
    Cookies.remove("accessToken");
    toast.success("Logged out successfully");
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out",
        isScrolled
          ? "bg-background/80 backdrop-blur-md border-b shadow-sm py-2"
          : "bg-transparent py-4"
      )}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="h-10 w-10 relative group-hover:scale-110 transition-transform duration-300">
            <img src="/images/branding/logo.png" alt="Saffron Table Logo" className="h-full w-full object-contain" />
          </div>
          <span className="text-xl font-bold tracking-tight">
            Saffron <span className="text-primary italic">Table</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          <NavigationMenu>
            <NavigationMenuList>
              {navItems.map((item) => (
                <NavigationMenuItem key={item.label}>
                  <NavigationMenuLink
                    asChild
                    className={cn(
                      navigationMenuTriggerStyle(),
                      "bg-transparent hover:bg-transparent hover:text-primary transition-colors font-medium text-base h-auto py-2"
                    )}
                  >
                    <Link href={item.href}>
                      {item.label}
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          <div className="h-6 w-[1px] bg-border mx-2" />

          <div className="flex items-center gap-3">
            <Button 
              variant="ghost" 
              size="icon" 
              className="rounded-full relative"
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingCart className="h-5 w-5" />
              {(cartTotalQuantity || 0) > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                  {cartTotalQuantity}
                </span>
              )}
            </Button>
            
            {user ? (
              <div className="flex items-center gap-4">
                <Link href={`/dashboard/${user?.role?.toLowerCase()}`}>
                  <Button variant="ghost" className="rounded-full font-bold text-sm hover:text-primary transition-colors">
                     Dashboard
                  </Button>
                </Link>
                <div className="h-4 w-[1px] bg-border mx-1" />
                <Button 
                  variant="outline" 
                  onClick={handleLogout}
                  className="rounded-full border-primary text-primary hover:bg-primary hover:text-white transition-all font-bold px-6 h-10 shadow-sm"
                >
                  Logout
                </Button>
              </div>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="ghost" size="icon" className="rounded-full">
                    <User className="h-5 w-5" />
                  </Button>
                </Link>
                <Button className="rounded-full px-6 shadow-md hover:shadow-lg transition-all">
                  Book a Table
                </Button>
              </>
            )}
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden flex items-center gap-3">
          <Button 
            variant="ghost" 
            size="icon" 
            className="rounded-full relative"
            onClick={() => setIsCartOpen(true)}
          >
            <ShoppingCart className="h-5 w-5" />
            {(cartTotalQuantity || 0) > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                {cartTotalQuantity}
              </span>
            )}
          </Button>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <SheetHeader className="text-left">
                <SheetTitle className="flex items-center gap-2">
                  <Utensils className="h-6 w-6 text-primary" />
                  <span>SAVOR.</span>
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-4 mt-8">
                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="text-lg font-medium hover:text-primary transition-colors py-2 border-b border-muted"
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="flex flex-col gap-3 mt-4">
                  <Button className="w-full rounded-full">Book a Table</Button>
                  {user ? (
                    <>
                      <Button asChild variant="outline" className="w-full rounded-full border-primary/20 bg-primary/5 text-primary font-bold">
                        <Link href={`/dashboard/${user?.role?.toLowerCase()}`}>
                          Dashboard
                        </Link>
                      </Button>
                      <Button 
                        variant="ghost" 
                        onClick={handleLogout}
                        className="w-full rounded-full text-destructive font-bold hover:bg-destructive/10"
                      >
                        Logout ({user?.name})
                      </Button>
                    </>
                  ) : (
                    <Link href="/login" className="w-full">
                      <Button variant="outline" className="w-full rounded-full">
                        <User className="mr-2 h-4 w-4" /> Sign In
                      </Button>
                    </Link>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      <CartDrawer isOpen={isCartOpen} setIsOpen={setIsCartOpen} />
    </header>
  );
}
