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
import { Github, Mail, Chrome, ArrowLeft } from "lucide-react";
import { SInput } from "@/components/forms/SInput";

const formSchema = z.object({
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  password: z.string().min(4, {
    message: "Password must be at least 4 characters.",
  }),
});

import { useLoginMutation } from "@/redux/api/authApi";
import { setCredentials } from "@/redux/features/authSlice";
import { useAppDispatch } from "@/redux/hooks";
import { toast } from "sonner";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [login, { isLoading }] = useLoginMutation();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      const res = await login(values).unwrap();
      if (res.success) {
        const { accessToken, user } = res.data;
        dispatch(setCredentials({ token: accessToken, user }));
        localStorage.setItem("accessToken", accessToken);
        localStorage.setItem("user", JSON.stringify(user));
        
        // Set cookie for middleware
        Cookies.set("accessToken", accessToken, { expires: 7 });
        
        toast.success("Logged in successfully");
        router.push("/");
      }
    } catch (error: unknown) {
      const err = error as { data?: { message?: string } };
      toast.error(err?.data?.message || "Something went wrong during login");
    }
  }

  return (
    <div className="flex min-h-screen">
      {/* Left Side: Form */}
      <div className="flex flex-col w-full lg:w-1/2 p-8 md:p-12 lg:p-24 justify-center bg-background">
        <div className="w-full max-w-sm mx-auto space-y-10">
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
                Welcome Back
              </Badge>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Login to <span className="text-primary italic">SAVOR.</span></h1>
              <p className="text-muted-foreground">Enter your credentials to access your account.</p>
            </div>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-4">
                <SInput
                  name="email"
                  label="Email Address"
                  placeholder="name@example.com"
                />
                <div className="space-y-2">
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                      Password
                    </label>
                    <Link 
                      href="/forgot-password" 
                      className="text-[10px] font-bold text-primary hover:underline uppercase tracking-widest"
                    >
                      Forgot password?
                    </Link>
                  </div>
                  <SInput
                    name="password"
                    type="password"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full h-12 rounded-xl text-base font-bold shadow-lg shadow-primary/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
                disabled={isLoading}
              >
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>
            </form>
          </Form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-muted" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-4 text-muted-foreground font-bold tracking-widest">Or continue with</span>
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

          <p className="text-center text-sm text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link 
              href="/register" 
              className="font-bold text-primary hover:underline"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>

      {/* Right Side: Image/Branding */}
      <div className="hidden lg:flex w-1/2 relative overflow-hidden bg-primary">
        <img 
          src="https://images.unsplash.com/photo-1550966841-3ee32c84232d?auto=format&fit=crop&q=80&w=2000" 
          alt="Luxury Dining" 
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-60 scale-110 animate-pulse-slow"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/80 via-primary/40 to-transparent" />
        <div className="relative w-full h-full flex flex-col justify-end p-24 text-white space-y-6">
          <div className="space-y-2">
            <div className="h-1 w-20 bg-white rounded-full" />
            <h2 className="text-5xl font-bold leading-tight">Beyond Just <br /><span className="italic">Fine Dining.</span></h2>
          </div>
          <p className="text-xl text-white/80 font-light max-w-lg leading-relaxed">
            &quot;Every dish we serve is a testament to our history—a blend of time-honored traditions and vanguard innovations.&quot;
          </p>
          <div className="flex gap-8 pt-8 opacity-60">
             <div className="text-center">
                <p className="text-2xl font-bold">15k+</p>
                <p className="text-[10px] uppercase font-bold tracking-widest">Happy Guests</p>
             </div>
             <div className="text-center">
                <p className="text-2xl font-bold">4.9/5</p>
                <p className="text-[10px] uppercase font-bold tracking-widest">Avg Rating</p>
             </div>
             <div className="text-center">
                <p className="text-2xl font-bold">3</p>
                <p className="text-[10px] uppercase font-bold tracking-widest">Michelin Stars</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
