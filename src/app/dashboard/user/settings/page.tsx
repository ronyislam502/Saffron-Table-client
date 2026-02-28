"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useChangePasswordMutation } from "@/redux/api/authApi";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { SInput } from "@/components/forms/SInput";
import { 
  Settings as SettingsIcon, 
  Lock, 
  Bell, 
  Eye, 
  ShieldCheck, 
  Smartphone,
  Mail,
  Moon,
  Sun,
  Monitor,
  Loader2,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const passwordSchema = z.object({
  oldPassword: z.string().min(1, "Current password is required"),
  newPassword: z.string().min(6, "New password must be at least 6 characters"),
  confirmPassword: z.string().min(1, "Please confirm your new password"),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type PasswordFormValues = z.infer<typeof passwordSchema>;

export default function SettingsPage() {
  const [changePassword, { isLoading: isChangingPassword }] = useChangePasswordMutation();
  const [theme, setTheme] = useState<"light" | "dark" | "system">("system");

  const passwordForm = useForm<PasswordFormValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: {
      oldPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const onPasswordSubmit = async (data: PasswordFormValues) => {
    try {
      const res = await changePassword({
        oldPassword: data.oldPassword,
        newPassword: data.newPassword,
      }).unwrap();
      
      if (res.success) {
        toast.success("Password updated successfully!");
        passwordForm.reset();
      }
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to change password. Please check your current password.");
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="bg-primary/10 p-3 rounded-2xl">
            <SettingsIcon className="h-8 w-8 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Account Settings</h1>
            <p className="text-muted-foreground mt-1 font-medium italic">
              Configure your security, notifications, and visual style.
            </p>
          </div>
        </div>
      </div>

      <Tabs defaultValue="security" className="space-y-6">
        <TabsList className="bg-card/40 backdrop-blur-xl border border-border/50 p-1 rounded-2xl h-14">
           <TabsTrigger value="security" className="rounded-xl px-8 font-bold data-[state=active]:bg-primary data-[state=active]:text-white transition-all h-full">
             <ShieldCheck className="h-4 w-4 mr-2" />
             Security
           </TabsTrigger>
           <TabsTrigger value="preferences" className="rounded-xl px-8 font-bold data-[state=active]:bg-primary data-[state=active]:text-white transition-all h-full">
             <Bell className="h-4 w-4 mr-2" />
             Preferences
           </TabsTrigger>
           <TabsTrigger value="appearance" className="rounded-xl px-8 font-bold data-[state=active]:bg-primary data-[state=active]:text-white transition-all h-full">
             <Monitor className="h-4 w-4 mr-2" />
             Appearance
           </TabsTrigger>
        </TabsList>

        {/* Security Section */}
        <TabsContent value="security" className="mt-0">
           <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1 space-y-6">
                 <div className="p-6 rounded-3xl bg-amber-500/5 border border-amber-500/10 space-y-4">
                    <div className="h-10 w-10 rounded-xl bg-amber-500 flex items-center justify-center shadow-lg shadow-amber-500/20">
                       <Lock className="h-5 w-5 text-white" />
                    </div>
                    <h4 className="font-bold text-amber-700">Security Recommendation</h4>
                    <p className="text-xs text-amber-700/70 leading-relaxed font-medium">
                       We recommend using a unique password that you don't use on any other site. Combine uppercase, numbers, and symbols for maximum protection.
                    </p>
                 </div>
                 <Alert className="border-none bg-primary/5 rounded-3xl p-6">
                    <AlertCircle className="h-4 w-4 text-primary" />
                    <AlertTitle className="font-bold text-primary">Two-Factor Authentication</AlertTitle>
                    <AlertDescription className="text-xs text-primary/70 mt-1 font-medium italic">
                       2FA is coming soon! Our team is working on bringing even stronger protection to your account.
                    </AlertDescription>
                 </Alert>
              </div>

              <Card className="lg:col-span-2 border-none shadow-2xl bg-card/40 backdrop-blur-xl overflow-hidden">
                <CardHeader className="border-b border-border/50 bg-muted/20 p-8">
                  <CardTitle className="text-xl">Update Password</CardTitle>
                  <CardDescription>Secure your profile with a new secret key.</CardDescription>
                </CardHeader>
                <CardContent className="p-8">
                  <Form {...passwordForm}>
                    <form onSubmit={passwordForm.handleSubmit(onPasswordSubmit)} className="space-y-6">
                      <SInput 
                        name="oldPassword" 
                        label="Current Password" 
                        type="password"
                        placeholder="••••••••" 
                      />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-border/50">
                        <SInput 
                          name="newPassword" 
                          label="New Password" 
                          type="password"
                          placeholder="••••••••" 
                        />
                        <SInput 
                          name="confirmPassword" 
                          label="Confirm New Password" 
                          type="password"
                          placeholder="••••••••" 
                        />
                      </div>
                      <div className="pt-4 flex justify-end">
                        <Button 
                          type="submit" 
                          disabled={isChangingPassword}
                          className="rounded-xl font-bold px-8 h-12 shadow-xl shadow-primary/20 bg-primary hover:bg-primary/90 transition-all active:scale-95"
                        >
                          {isChangingPassword ? (
                            <>
                              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                              Updating...
                            </>
                          ) : (
                            "Update Password"
                          )}
                        </Button>
                      </div>
                    </form>
                  </Form>
                </CardContent>
              </Card>
           </div>
        </TabsContent>

        {/* Preferences Section */}
        <TabsContent value="preferences" className="mt-0 space-y-8">
           <Card className="border-none shadow-2xl bg-card/40 backdrop-blur-xl p-8 rounded-[2rem]">
              <div className="flex items-center gap-4 mb-8">
                 <div className="p-3 bg-indigo-500/10 rounded-2xl">
                    <Bell className="h-6 w-6 text-indigo-500" />
                 </div>
                 <div>
                    <h3 className="text-xl font-bold">Smart Notifications</h3>
                    <p className="text-sm text-muted-foreground italic">Stay informed about your orders and rewards.</p>
                 </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                 {[
                   { id: "email-orders", label: "Order Progress Updates", desc: "Receive real-time emails as your meal is prepared and delivered.", icon: Mail },
                   { id: "push-offers", label: "Exclusive Gourmet Offers", desc: "Get notified about weekly specials and private tasting events.", icon: Eye },
                   { id: "sms-delivery", label: "SMS Arrival Alerts", desc: "Direct text messages when your courier is 5 minutes away.", icon: Smartphone },
                   { id: "email-news", label: "Monthly Culinary Journal", desc: "Our curated newsletter featuring chef stories and seasonal menus.", icon: SettingsIcon },
                 ].map((pref: any) => (
                   <div key={pref.id} className="flex items-start justify-between gap-4 p-4 rounded-2xl hover:bg-muted/30 transition-all border border-transparent hover:border-border/50">
                      <div className="flex gap-4">
                        <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-card/40 border border-border/50 text-muted-foreground">
                           <pref.icon className="h-5 w-5" />
                        </div>
                        <div className="space-y-1">
                           <Label htmlFor={pref.id} className="text-sm font-bold cursor-pointer">{pref.label}</Label>
                           <p className="text-[10px] text-muted-foreground leading-relaxed font-medium">{pref.desc}</p>
                        </div>
                      </div>
                      <Switch id={pref.id} defaultChecked className="data-[state=checked]:bg-primary" />
                   </div>
                 ))}
              </div>
           </Card>
        </TabsContent>

        {/* Appearance Section */}
        <TabsContent value="appearance" className="mt-0">
           <Card className="border-none shadow-2xl bg-card/40 backdrop-blur-xl p-8 rounded-[2rem]">
              <div className="max-w-xl mx-auto text-center space-y-10 py-8">
                 <div className="space-y-2">
                    <h3 className="text-2xl font-black italic tracking-tight">Visual Theme</h3>
                    <p className="text-sm text-muted-foreground font-medium">Customize how the dashboard looks on your device.</p>
                 </div>

                 <div className="grid grid-cols-3 gap-6">
                    {[
                      { id: "light", icon: Sun, label: "Daylight" },
                      { id: "dark", icon: Moon, label: "Midnight" },
                      { id: "system", icon: Monitor, label: "Automatic" }
                    ].map((mode: any) => (
                      <button 
                        key={mode.id}
                        onClick={() => setTheme(mode.id as any)}
                        className={cn(
                          "flex flex-col items-center gap-4 p-8 rounded-3xl border-2 transition-all duration-300 relative group overflow-hidden",
                          theme === mode.id 
                            ? "border-primary bg-primary/5 shadow-xl shadow-primary/10" 
                            : "border-border/50 bg-muted/20 hover:border-border hover:bg-muted/40"
                        )}
                      >
                         <div className={cn(
                           "p-4 rounded-2xl transition-all duration-500",
                           theme === mode.id ? "bg-primary text-white scale-110 rotate-12" : "bg-card text-muted-foreground group-hover:scale-110"
                         )}>
                            <mode.icon className="h-8 w-8" />
                         </div>
                         <span className={cn(
                           "text-xs font-black uppercase tracking-widest",
                           theme === mode.id ? "text-primary" : "text-muted-foreground"
                         )}>
                           {mode.label}
                         </span>
                         {theme === mode.id && (
                            <motion.div 
                              layoutId="active-theme"
                              className="absolute top-2 right-2"
                            >
                               <CheckCircle2 className="h-4 w-4 text-primary" />
                            </motion.div>
                         )}
                      </button>
                    ))}
                 </div>

                 <p className="text-[10px] text-muted-foreground font-medium italic border-t border-border/50 pt-8 mt-8">
                   * Note: Theme changes are currently local to your browser session. Account-wide syncing is under development.
                 </p>
              </div>
           </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
