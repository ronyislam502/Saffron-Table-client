"use client";

import { useGetMyReservationsQuery } from "@/redux/api/reservationApi";
import { useAppSelector } from "@/redux/hooks";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { 
  Calendar as CalendarIcon, 
  Clock, 
  Users, 
  UtensilsCrossed,
  CheckCircle2,
  XCircle,
  Timer
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function UserReservationsPage() {
  const user = useAppSelector((state) => state.auth.user);
  const { data: reservationsResponse, isLoading } = useGetMyReservationsQuery(user?.email, {
    skip: !user?.email,
  });

  const reservations = reservationsResponse?.data || [];

  const statusColors: any = {
    PENDING: "bg-amber-500/10 text-amber-500 border-amber-500/20",
    CONFIRMED: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
    CANCELLED: "bg-rose-500/10 text-rose-500 border-rose-500/20",
    COMPLETED: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "PENDING": return <Timer className="h-3 w-3 mr-1" />;
      case "CONFIRMED": return <CheckCircle2 className="h-3 w-3 mr-1" />;
      case "CANCELLED": return <XCircle className="h-3 w-3 mr-1" />;
      case "COMPLETED": return <CheckCircle2 className="h-3 w-3 mr-1" />;
      default: return null;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Reservations</h1>
          <p className="text-muted-foreground mt-1 font-medium italic">
            View and track your upcoming table bookings.
          </p>
        </div>
      </div>

      <Card className="border-none shadow-2xl bg-card/40 backdrop-blur-xl overflow-hidden">
        <CardHeader className="border-b border-border/50 bg-muted/20 px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-lg">
              <CalendarIcon className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-xl">Booking History</CardTitle>
              <CardDescription>A complete history of your dining reservations.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/10">
              <TableRow className="hover:bg-transparent border-border/50">
                <TableHead className="pl-8 py-4 font-bold uppercase text-[10px] tracking-widest">Date & Time</TableHead>
                <TableHead className="font-bold uppercase text-[10px] tracking-widest">Guests</TableHead>
                <TableHead className="font-bold uppercase text-[10px] tracking-widest">Status</TableHead>
                <TableHead className="font-bold uppercase text-[10px] tracking-widest">Booked On</TableHead>
                <TableHead className="pr-8 text-right font-bold uppercase text-[10px] tracking-widest">Details</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <AnimatePresence mode="popLayout">
                {isLoading ? (
                  <TableRow>
                    <TableCell colSpan={5} className="h-64 text-center">
                       <div className="flex flex-col items-center justify-center gap-4 text-muted-foreground animate-pulse">
                          <div className="h-8 w-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
                          <span className="font-bold italic">Checking bookings...</span>
                       </div>
                    </TableCell>
                  </TableRow>
                ) : reservations.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="h-64 text-center">
                       <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground">
                          <UtensilsCrossed className="h-12 w-12 opacity-20" />
                          <span className="font-medium italic">You haven&apos;t made any reservations yet.</span>
                       </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  reservations.map((res: any, index: number) => (
                    <motion.tr 
                      key={res._id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="group hover:bg-muted/20 transition-colors border-border/50"
                    >
                      <TableCell className="pl-8">
                        <div className="flex flex-col">
                          <span className="text-sm font-bold flex items-center gap-2">
                             <CalendarIcon className="h-3 w-3 text-primary" />
                             {new Date(res.date).toLocaleDateString()}
                          </span>
                          <span className="text-[10px] text-muted-foreground flex items-center gap-2 pl-5">
                             <Clock className="h-2.5 w-2.5" />
                             {res.time}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm font-medium">{res.guests} Guests</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={`rounded-full px-3 py-0 font-bold text-[9px] uppercase tracking-widest border ${statusColors[res.status] || ""}`}>
                           {getStatusIcon(res.status)}
                           {res.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground">
                        {new Date(res.createdAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="pr-8 text-right">
                        <span className="text-[10px] text-muted-foreground italic truncate max-w-[150px] inline-block">
                           {res.message || "No special requests"}
                        </span>
                      </TableCell>
                    </motion.tr>
                  ))
                )}
              </AnimatePresence>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
