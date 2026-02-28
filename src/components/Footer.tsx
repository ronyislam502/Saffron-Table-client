"use client";

import Link from "next/link";
import { Utensils, Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { usePathname } from "next/navigation";

export function Footer() {
  const pathname = usePathname();
  const isDashboard = pathname?.startsWith("/dashboard");
  const currentYear = new Date().getFullYear();

  if (isDashboard) return null;

  return (
    <footer className="bg-muted/50 pt-16 pb-8 border-t">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand & Mission */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-3">
              <div className="h-12 w-12 shrink-0">
                <img src="/images/branding/logo.png" alt="Saffron Table Logo" className="h-full w-full object-contain" />
              </div>
              <span className="text-2xl font-bold tracking-tight">
                Saffron <span className="text-primary italic">Table</span>
              </span>
            </Link>
            <p className="text-muted-foreground leading-relaxed">
              Experience the art of fine dining with Saffron Table. We bring together local ingredients and culinary innovation to create unforgettable flavors.
            </p>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="rounded-full hover:bg-primary hover:text-primary-foreground transition-all duration-300">
                <Instagram className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="rounded-full hover:bg-primary hover:text-primary-foreground transition-all duration-300">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="rounded-full hover:bg-primary hover:text-primary-foreground transition-all duration-300">
                <Twitter className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-4">
              {["Menu", "Our Story", "Book a Table", "Private Events", "Gift Cards"].map((link) => (
                <li key={link}>
                  <Link href="#" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-primary" />
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span>123 Culinary Ave, Food District<br />Gourmet City, GC 12345</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <span>hello@savor-restaurant.com</span>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Opening Hours</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Mon - Thu</span>
                <span className="font-medium">11:00 AM - 10:00 PM</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Fri - Sat</span>
                <span className="font-medium">11:00 AM - 11:30 PM</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Sunday</span>
                <span className="font-medium">10:00 AM - 9:00 PM</span>
              </div>
            </div>
            <div className="pt-4">
              <Button variant="outline" className="w-full rounded-full border-primary/20 hover:border-primary">
                Get Directions
              </Button>
            </div>
          </div>
        </div>

        <Separator className="my-12 bg-border/50" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-muted-foreground">
          <p suppressHydrationWarning>© {currentYear} Saffron Table Restaurant Group. All rights reserved.</p>
          <div className="flex gap-8">
            <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-primary transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
