"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { 
  Form, 
  FormControl, 
  FormField, 
  FormItem, 
  FormLabel, 
  FormMessage 
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { 
  Mail, 
  ArrowLeft,
  Loader2,
  ShieldCheck,
  Sparkles
} from "lucide-react";
import { useForgetPasswordMutation } from "@/redux/api/authApi";
import { toast } from "sonner";
import { motion } from "framer-motion";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";

const forgotPasswordSchema = z.object({
  email: z.string().email("Invalid email address"),
});

type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPasswordPage() {
  const [forgetPassword, { isLoading, isSuccess }] = useForgetPasswordMutation();

  const form = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  async function onSubmit(data: ForgotPasswordFormValues) {
    try {
      const res = await forgetPassword(data).unwrap();
      if (res.success) {
        toast.success("Reset link sent! Please check your email inbox.");
      }
    } catch (error: any) {
      toast.error(error?.data?.message || "Something went wrong. Please try again.");
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 -right-4 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md z-10"
      >
        <Card className="border-none shadow-2xl bg-card/40 backdrop-blur-xl overflow-hidden rounded-[2.5rem]">
          <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
          
          <CardContent className="p-10">
            <div className="mb-10 text-center space-y-4">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary mb-2">
                 <ShieldCheck className="h-8 w-8" />
              </div>
              <h1 className="text-3xl font-black tracking-tight">Recover Access</h1>
              <p className="text-sm text-muted-foreground font-medium italic">
                Enter your email address and we&apos;ll transmit a high-security reset link to your inbox.
              </p>
            </div>

            {isSuccess ? (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6 text-center"
              >
                <div className="p-6 rounded-3xl bg-emerald-500/5 border border-emerald-500/10 space-y-3">
                   <div className="h-10 w-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
                      <Mail className="h-5 w-5" />
                   </div>
                   <h3 className="font-bold text-emerald-600">Transmission Successful</h3>
                   <p className="text-xs text-emerald-600/70 font-medium leading-relaxed">
                     A restoration link has been dispatched to your terminal. Please check your inbox and sub-folders.
                   </p>
                </div>
                <Link href="/login">
                  <Button variant="outline" className="w-full rounded-2xl h-12 border-primary/20 hover:bg-primary/5 font-black uppercase tracking-widest text-[10px]">
                    Return to Navigation
                  </Button>
                </Link>
              </motion.div>
            ) : (
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/70 ml-1">Terminal Email</FormLabel>
                        <FormControl>
                          <div className="relative group">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-primary/40 group-focus-within:text-primary transition-colors" />
                            <Input 
                              placeholder="operator@savor.com" 
                              {...field} 
                              className="h-14 pl-12 rounded-2xl border-border/50 bg-background/50 focus:ring-primary/20 shadow-inner" 
                            />
                          </div>
                        </FormControl>
                        <FormMessage className="text-[10px] font-bold" />
                      </FormItem>
                    )}
                  />

                  <Button 
                    type="submit" 
                    disabled={isLoading}
                    className="w-full h-14 rounded-2xl bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-widest text-sm shadow-xl shadow-primary/20 transition-all active:scale-[0.98] group"
                  >
                    {isLoading ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      <>
                        Request Reset Link
                        <Sparkles className="h-4 w-4 ml-2 group-hover:rotate-12 transition-transform" />
                      </>
                    )}
                  </Button>

                  <Link href="/login" className="flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors group pt-4">
                    <ArrowLeft className="h-3.3 w-3.3 group-hover:-translate-x-1 transition-transform" />
                    Back to Login
                  </Link>
                </form>
              </Form>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
