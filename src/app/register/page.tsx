"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Github, Chrome, ArrowLeft, User, Mail, Lock, Star, Heart } from "lucide-react";
import { SInput } from "@/components/forms/SInput";

const formSchema = z.object({
  fullName: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  password: z.string().min(4, {
    message: "Password must be at least 4 characters.",
  }),
  confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

import { useRegisterMutation } from "@/redux/api/authApi";
import { setCredentials } from "@/redux/features/authSlice";
import { useAppDispatch } from "@/redux/hooks";
import { toast } from "sonner";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [register, { isLoading }] = useRegisterMutation();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      const { fullName, email, password } = values;
      const res = await register({ name: fullName, email, password }).unwrap();
      if (res.success) {
        const { accessToken, user } = res.data;
        dispatch(setCredentials({ token: accessToken, user }));
        localStorage.setItem("accessToken", accessToken);
        localStorage.setItem("user", JSON.stringify(user));
        
        // Set cookie for middleware
        Cookies.set("accessToken", accessToken, { expires: 7 });

        toast.success("Account created successfully!");
        router.push("/");
      }
    } catch (error: unknown) {
      const err = error as { data?: { message?: string } };
      toast.error(err?.data?.message || "Registration failed");
    }
  }

  return (
    <div className="flex min-h-screen">
      {/* Right Side: Image/Branding (Flipped for variety) */}
      <div className="hidden lg:flex w-1/2 relative overflow-hidden bg-primary order-2">
        <img 
          src="https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&q=80&w=2000" 
          alt="Culinary Creation" 
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-60 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-bl from-primary/80 via-primary/40 to-transparent" />
        <div className="relative w-full h-full flex flex-col justify-center p-24 text-white space-y-8">
           <div className="space-y-4">
             <Badge className="bg-white/20 backdrop-blur-md text-white border-white/20 rounded-full px-4 py-1 text-xs font-bold uppercase tracking-widest">
                Join the Circle
             </Badge>
             <h2 className="text-6xl font-black tracking-tighter leading-[0.9]">Experience <br /><span className="text-secondary italic">Exclusivity.</span></h2>
           </div>
           
           <div className="space-y-6 max-w-md">
             <div className="flex items-start gap-4">
               <div className="h-10 w-10 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center shrink-0">
                  <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
               </div>
               <div>
                 <h4 className="font-bold text-lg">Priority Reservations</h4>
                 <p className="text-white/60 text-sm">Members get early access to booking slots and seasonal events.</p>
               </div>
             </div>
             <div className="flex items-start gap-4">
               <div className="h-10 w-10 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center shrink-0">
                  <Heart className="h-5 w-5 text-red-400 fill-red-400" />
               </div>
               <div>
                 <h4 className="font-bold text-lg">Curated Preferences</h4>
                 <p className="text-white/60 text-sm">Save your dietary preferences and favorite dishes for a tailored experience.</p>
               </div>
             </div>
           </div>
        </div>
      </div>

      {/* Left Side: Form */}
      <div className="flex flex-col w-full lg:w-1/2 p-8 md:p-12 lg:p-24 justify-center bg-background order-1">
        <div className="w-full max-w-sm mx-auto space-y-8">
          <div className="space-y-4">
            <Link 
              href="/" 
              className="inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors group"
            >
              <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
              Back to Home
            </Link>
            <div className="space-y-2">
              <Badge variant="outline" className="px-3 py-0.5 rounded-full border-primary text-primary font-bold text-[10px] uppercase tracking-widest">
                New Account
              </Badge>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Create an <span className="text-primary italic">Account</span></h1>
              <p className="text-muted-foreground">Join us for a personalized culinary journey.</p>
            </div>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
              <div className="space-y-4">
                <FormField
                  control={form.control}
                  name="fullName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Full Name</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="John Doe" 
                          {...field} 
                          className="rounded-xl h-11 bg-muted/30 border-none focus-visible:ring-primary/20"
                        />
                      </FormControl>
                      <FormMessage className="text-[10px]" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Email Address</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="name@example.com" 
                          {...field} 
                          className="rounded-xl h-11 bg-muted/30 border-none focus-visible:ring-primary/20"
                        />
                      </FormControl>
                      <FormMessage className="text-[10px]" />
                    </FormItem>
                  )}
                />
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Password</FormLabel>
                        <FormControl>
                          <Input 
                            type="password" 
                            placeholder="••••••••" 
                            {...field} 
                            className="rounded-xl h-11 bg-muted/30 border-none focus-visible:ring-primary/20"
                          />
                        </FormControl>
                        <FormMessage className="text-[10px]" />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="confirmPassword"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Confirm</FormLabel>
                        <FormControl>
                          <Input 
                            type="password" 
                            placeholder="••••••••" 
                            {...field} 
                            className="rounded-xl h-11 bg-muted/30 border-none focus-visible:ring-primary/20"
                          />
                        </FormControl>
                        <FormMessage className="text-[10px]" />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <Button asChild variant="outline" type="button" className="w-full rounded-xl border-border/50 h-10 font-bold hover:bg-muted transition-all">
                  <a href="http://localhost:5000/api/auth/google">
                    <Chrome className="mr-2 h-4 w-4 text-primary" />
                    Continue with Google
                  </a>
                </Button>
              </div>

              <div className="flex items-center space-x-2 py-2">
                 <input type="checkbox" id="terms" className="rounded border-muted text-primary focus:ring-primary/20 h-4 w-4" required />
                 <label htmlFor="terms" className="text-xs text-muted-foreground">
                   I agree to the <Link href="#" className="text-primary font-bold hover:underline">Terms of Service</Link> and <Link href="#" className="text-primary font-bold hover:underline">Privacy Policy</Link>
                 </label>
              </div>

              <Button 
                type="submit" 
                className="w-full h-11 rounded-xl text-base font-bold shadow-lg shadow-primary/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
                disabled={isLoading}
              >
                {isLoading ? "Creating account..." : "Sign Up"}
              </Button>
            </form>
          </Form>

          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link 
              href="/login" 
              className="font-bold text-primary hover:underline"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}


