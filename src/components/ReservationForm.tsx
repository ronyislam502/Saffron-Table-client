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
  Calendar as CalendarIcon, 
  Users, 
  Clock, 
  MessageSquare, 
  Send,
  Loader2
} from "lucide-react";
import { useCreateReservationMutation } from "@/redux/api/reservationApi";
import { toast } from "sonner";
import { motion } from "framer-motion";

const reservationSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number is too short"),
  date: z.string().min(1, "Date is required"),
  time: z.string().min(1, "Time is required"),
  guests: z.number().min(1, "At least 1 guest required").max(20, "For more than 20 guests, please contact us directly"),
  message: z.string().optional(),
});

type ReservationFormValues = z.infer<typeof reservationSchema>;

export function ReservationForm() {
  const [createReservation, { isLoading }] = useCreateReservationMutation();

  const form = useForm<ReservationFormValues>({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      date: "",
      time: "",
      guests: 2,
      message: "",
    },
  });

  async function onSubmit(data: ReservationFormValues) {
    try {
      await createReservation(data).unwrap();
      toast.success("Table reserved successfully! We will contact you shortly.");
      form.reset();
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to reserve table. Please try again.");
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-bold uppercase tracking-widest text-muted-foreground/70">Full Name</FormLabel>
                <FormControl>
                  <Input placeholder="John Doe" {...field} className="h-12 rounded-xl border-border/50 bg-background/50 backdrop-blur-sm focus:ring-primary/20" />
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
                <FormLabel className="text-sm font-bold uppercase tracking-widest text-muted-foreground/70">Email Address</FormLabel>
                <FormControl>
                  <Input placeholder="john@example.com" {...field} className="h-12 rounded-xl border-border/50 bg-background/50 backdrop-blur-sm focus:ring-primary/20" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-bold uppercase tracking-widest text-muted-foreground/70">Phone Number</FormLabel>
                <FormControl>
                  <Input placeholder="+1 (555) 000-0000" {...field} className="h-12 rounded-xl border-border/50 bg-background/50 backdrop-blur-sm focus:ring-primary/20" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="guests"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-bold uppercase tracking-widest text-muted-foreground/70">Number of Guests</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Users className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input 
                      type="number" 
                      {...field} 
                      onChange={(e) => field.onChange(parseInt(e.target.value))}
                      className="h-12 pl-12 rounded-xl border-border/50 bg-background/50 backdrop-blur-sm focus:ring-primary/20" 
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="date"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-bold uppercase tracking-widest text-muted-foreground/70">Date</FormLabel>
                <FormControl>
                  <div className="relative">
                    <CalendarIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input type="date" {...field} className="h-12 pl-12 rounded-xl border-border/50 bg-background/50 backdrop-blur-sm focus:ring-primary/20" />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="time"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-bold uppercase tracking-widest text-muted-foreground/70">Time</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Clock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input type="time" {...field} className="h-12 pl-12 rounded-xl border-border/50 bg-background/50 backdrop-blur-sm focus:ring-primary/20" />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-bold uppercase tracking-widest text-muted-foreground/70">Special Requests (Optional)</FormLabel>
              <FormControl>
                <div className="relative">
                  <MessageSquare className="absolute left-4 top-4 h-4 w-4 text-muted-foreground" />
                  <Textarea 
                    placeholder="Let us know if you have any allergies or special requirements..." 
                    {...field} 
                    className="min-h-[120px] pl-12 rounded-2xl border-border/50 bg-background/50 backdrop-blur-sm focus:ring-primary/20 resize-none" 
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
          className="w-full h-14 rounded-2xl bg-primary hover:bg-primary/90 text-white font-bold text-lg shadow-xl shadow-primary/20 transition-all group"
        >
          {isLoading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <>
              Confirm Reservation
              <Send className="h-5 w-5 ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </>
          )}
        </Button>
      </form>
    </Form>
  );
}
