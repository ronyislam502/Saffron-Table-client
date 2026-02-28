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
  Lock, 
  ShieldCheck,
  Loader2,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { useResetPasswordMutation } from "@/redux/api/authApi";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { useSearchParams, useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { useEffect, useState } from "react";

const resetPasswordSchema = z.object({
  newPassword: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string().min(1, "Please confirm your password"),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>;

export default function ResetPasswordPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [resetPassword, { isLoading, isSuccess }] = useResetPasswordMutation();
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const t = searchParams.get("token");
    if (!t) {
      toast.error("Invalid or missing reset token.");
    } else {
      setToken(t);
    }
  }, [searchParams]);

  const form = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      newPassword: "",
      confirmPassword: "",
    },
  });

  async function onSubmit(data: ResetPasswordFormValues) {
    if (!token) {
      toast.error("Reset token is required to proceed.");
      return;
    }

    try {
      const res = await resetPassword({ 
        token, 
        newPassword: data.newPassword 
      }).unwrap();
      
      if (res.success) {
        toast.success("Security key restored! You can now log in with your new password.");
        setTimeout(() => router.push("/login"), 3000);
      }
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to reset password. Link may be expired.");
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] -mr-64 -mt-64" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] -ml-64 -mb-64" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md z-10"
      >
        <Card className="border-none shadow-2xl bg-card/40 backdrop-blur-xl rounded-[2.5rem] overflow-hidden">
          <div className="absolute inset-x-0 bottom-0 h-1.5 bg-gradient-to-r from-transparent via-primary to-transparent opacity-30" />
          
          <CardContent className="p-10">
            <div className="mb-10 text-center space-y-4">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary mb-2 shadow-inner">
                 <Lock className="h-8 w-8" />
              </div>
              <h1 className="text-3xl font-black tracking-tighter">Security Reset</h1>
              <p className="text-sm text-muted-foreground font-medium italic">
                Set a high-entropy secret key to restore access to your culinary dashboard.
              </p>
            </div>

            {isSuccess ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-6"
              >
                <div className="p-6 rounded-3xl bg-emerald-500/5 border border-emerald-500/10 space-y-3">
                   <div className="h-10 w-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
                      <CheckCircle2 className="h-5 w-5" />
                   </div>
                   <h3 className="font-bold text-emerald-600 uppercase tracking-tighter">Identity Verified</h3>
                   <p className="text-xs text-emerald-600/70 font-bold leading-relaxed">
                     Your security credentials have been updated. Redirecting to terminal in 3 seconds...
                   </p>
                </div>
                <Link href="/login">
                  <Button className="w-full rounded-2xl h-12 bg-emerald-500 hover:bg-emerald-600 text-white font-black uppercase tracking-widest text-[10px] shadow-lg shadow-emerald-500/20">
                    Jump to Login Now
                  </Button>
                </Link>
              </motion.div>
            ) : (
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  {!token && (
                    <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/20 flex items-center gap-3 text-destructive animate-pulse">
                      <AlertCircle className="h-5 w-5 shrink-0" />
                      <p className="text-[10px] font-black uppercase tracking-widest">Awaiting Valid Terminal Token</p>
                    </div>
                  )}

                  <FormField
                    control={form.control}
                    name="newPassword"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/70 ml-1">New Secret Key</FormLabel>
                        <FormControl>
                          <div className="relative group">
                            <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-primary/40 group-focus-within:text-primary transition-colors" />
                            <Input 
                              type="password" 
                              placeholder="••••••••" 
                              {...field} 
                              className="h-14 pl-12 rounded-2xl border-border/50 bg-background/50 focus:ring-primary/20 shadow-inner" 
                            />
                          </div>
                        </FormControl>
                        <FormMessage className="text-[10px] font-bold" />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="confirmPassword"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/70 ml-1">Confirm Secret Key</FormLabel>
                        <FormControl>
                          <div className="relative group">
                            <CheckCircle2 className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-primary/40 group-focus-within:text-primary transition-colors" />
                            <Input 
                              type="password" 
                              placeholder="••••••••" 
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
                    disabled={isLoading || !token}
                    className="w-full h-14 rounded-2xl bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-widest text-sm shadow-xl shadow-primary/20 transition-all active:scale-[0.98] group"
                  >
                    {isLoading ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      <>
                        Finalize Security Reset
                        <Lock className="h-4 w-4 ml-2 group-hover:scale-110 transition-transform" />
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
