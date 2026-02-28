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
import { Textarea } from "@/components/ui/textarea";
import { 
  Mail, 
  Send,
  Loader2,
  MessageSquare,
  User,
  Type,
  Phone,
  MapPin,
  Clock
} from "lucide-react";
import { useSendContactMessageMutation } from "@/redux/api/contactApi";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function DashboardContactPage() {
  const [sendMessage, { isLoading }] = useSendContactMessageMutation();

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  async function onSubmit(data: ContactFormValues) {
    try {
      await sendMessage(data).unwrap();
      toast.success("Message sent successfully! Our concierge team will reply soon.");
      form.reset();
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to send message. Please try again.");
    }
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Support Concierge</h1>
          <p className="text-muted-foreground mt-1">
            Need help? Send us a message and we'll get back to you within 24 hours.
          </p>
        </div>
        <Badge variant="outline" className="w-fit px-4 py-1.5 rounded-full border-primary/20 bg-primary/5 text-primary font-bold text-xs uppercase tracking-widest">
           Priority Support Enabled
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact Form */}
        <Card className="lg:col-span-2 border-none shadow-lg bg-card/50 backdrop-blur-sm p-8">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/70">Full Name</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <User className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-primary/40" />
                          <Input placeholder="John Doe" {...field} className="h-12 pl-12 rounded-xl border-border/50 bg-background/50 focus:ring-primary/20" />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/70">Email Address</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-primary/40" />
                          <Input placeholder="john@example.com" {...field} className="h-12 pl-12 rounded-xl border-border/50 bg-background/50 focus:ring-primary/20" />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="subject"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/70">Subject</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Type className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-primary/40" />
                        <Input placeholder="Order Inquiry, Table Booking, etc." {...field} className="h-12 pl-12 rounded-xl border-border/50 bg-background/50 focus:ring-primary/20" />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/70">Message</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <MessageSquare className="absolute left-4 top-4 h-4 w-4 text-primary/40" />
                        <Textarea 
                          placeholder="Tell us how we can assist you today..." 
                          {...field} 
                          className="min-h-[150px] pl-12 rounded-2xl border-border/50 bg-background/50 focus:ring-primary/20 resize-none" 
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button 
                type="submit" 
                disabled={isLoading}
                className="w-full h-14 rounded-2xl bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-widest text-sm shadow-xl shadow-primary/20 transition-all group"
              >
                {isLoading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <>
                    Transmit Message
                    <Send className="h-4 w-4 ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </>
                )}
              </Button>
            </form>
          </Form>
        </Card>

        {/* Sidebar Info */}
        <div className="space-y-6">
          <Card className="border-none shadow-lg bg-primary p-8 text-primary-foreground relative overflow-hidden group">
             <div className="absolute -bottom-10 -right-10 opacity-10 rotate-12 group-hover:scale-110 transition-transform duration-700">
               <Phone className="h-40 w-40" />
             </div>
             <h3 className="text-2xl font-black tracking-tighter mb-4">Direct Hotline</h3>
             <p className="text-sm opacity-80 leading-relaxed font-medium mb-6">Immediate assistance needed? Call our VIP concierge line directly.</p>
             <div className="flex items-center gap-4 bg-white/10 p-4 rounded-2xl backdrop-blur-md">
                <Phone className="h-5 w-5 text-white" />
                <span className="font-bold">+1 (555) VIP-SAVOR</span>
             </div>
          </Card>

          <Card className="border-none shadow-lg bg-card/50 backdrop-blur-sm p-8 space-y-6">
             <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Office Hours</h3>
             <div className="space-y-4">
                <div className="flex justify-between items-center text-sm">
                   <span className="font-bold text-muted-foreground">Monday - Friday</span>
                   <span className="font-black">9:00 - 22:00</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                   <span className="font-bold text-muted-foreground">Sat - Sun</span>
                   <span className="font-black">11:00 - 23:00</span>
                </div>
             </div>
             <div className="pt-6 border-t border-muted/50">
                <div className="flex items-center gap-3">
                   <MapPin className="h-4 w-4 text-primary" />
                   <span className="text-xs font-bold">123 Culinary Ave, Gourmet City</span>
                </div>
             </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
