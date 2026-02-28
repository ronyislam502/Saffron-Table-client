"use client";

import { 
  useGetAllReservationsQuery, 
  useUpdateReservationStatusMutation,
  useDeleteReservationMutation 
} from "@/redux/api/reservationApi";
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
import { Button } from "@/components/ui/button";
import { 
  Calendar as CalendarIcon, 
  Clock, 
  Users, 
  Search,
  CheckCircle2,
  XCircle,
  Timer,
  Trash2,
  MoreVertical,
  Mail,
  Phone,
  User as UserIcon
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export default function AdminReservationsPage() {
  const { data: reservationsResponse, isLoading } = useGetAllReservationsQuery({});
  const [updateStatus, { isLoading: isUpdating }] = useUpdateReservationStatusMutation();
  const [deleteReservation, { isLoading: isDeleting }] = useDeleteReservationMutation();

  const reservations = reservationsResponse?.data || [];

  const handleStatusUpdate = async (id: string, status: string) => {
    try {
      await updateStatus({ id, status }).unwrap();
      toast.success(`Reservation marked as ${status.toLowerCase()}`);
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to update status");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this reservation?")) return;
    try {
      await deleteReservation(id).unwrap();
      toast.success("Reservation deleted successfully");
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to delete reservation");
    }
  };

  const statusColors: any = {
    PENDING: "bg-amber-500/10 text-amber-500 border-amber-500/20",
    CONFIRMED: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
    CANCELLED: "bg-rose-500/10 text-rose-500 border-rose-500/20",
    COMPLETED: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Reservation Management</h1>
          <p className="text-muted-foreground mt-1 font-medium italic">
            Monitor, confirm, and manage all dining bookings.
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
              <CardTitle className="text-xl">All Bookings</CardTitle>
              <CardDescription>Comprehensive list of and controls for all restaurant reservations.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/10">
              <TableRow className="hover:bg-transparent border-border/50">
                <TableHead className="pl-8 py-4 font-bold uppercase text-[10px] tracking-widest">Customer</TableHead>
                <TableHead className="font-bold uppercase text-[10px] tracking-widest">Schedule</TableHead>
                <TableHead className="font-bold uppercase text-[10px] tracking-widest">Guests</TableHead>
                <TableHead className="font-bold uppercase text-[10px] tracking-widest">Status</TableHead>
                <TableHead className="pr-8 text-right font-bold uppercase text-[10px] tracking-widest">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <AnimatePresence mode="popLayout">
                {isLoading ? (
                  <TableRow>
                    <TableCell colSpan={5} className="h-64 text-center">
                       <div className="flex flex-col items-center justify-center gap-4 text-muted-foreground animate-pulse">
                          <div className="h-8 w-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
                          <span className="font-bold italic">Synchronizing bookings...</span>
                       </div>
                    </TableCell>
                  </TableRow>
                ) : reservations.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="h-64 text-center">
                       <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground">
                          <CalendarIcon className="h-12 w-12 opacity-20" />
                          <span className="font-medium italic">No reservations found in system.</span>
                       </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  reservations.map((res: any, index: number) => (
                    <motion.tr 
                      key={res._id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.03 }}
                      className="group/row hover:bg-muted/20 transition-colors border-border/50"
                    >
                      <TableCell className="pl-8">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-xl bg-muted overflow-hidden flex items-center justify-center border border-border/50">
                             {res.user?.avatar ? (
                               <img src={res.user.avatar} className="h-full w-full object-cover" />
                             ) : (
                               <UserIcon className="h-5 w-5 text-muted-foreground/30" />
                             )}
                          </div>
                          <div className="flex flex-col">
                            <span className="text-sm font-bold">{res.name}</span>
                            <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                               <Mail className="h-2.5 w-2.5" />
                               <span>{res.email}</span>
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                         <div className="flex flex-col">
                           <span className="text-sm font-medium">{new Date(res.date).toLocaleDateString()}</span>
                           <span className="text-[10px] text-muted-foreground italic">{res.time}</span>
                         </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="rounded-xl border-primary/20 bg-primary/5 text-primary py-0 font-bold">
                           {res.guests} PPL
                        </Badge>
                      </TableCell>
                      <TableCell>
                         <Badge className={cn(
                           "rounded-full px-3 py-0 font-bold text-[9px] uppercase tracking-widest border",
                           statusColors[res.status]
                         )}>
                            {res.status}
                         </Badge>
                      </TableCell>
                      <TableCell className="pr-8 text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-48 rounded-xl">
                            <DropdownMenuItem onClick={() => handleStatusUpdate(res._id, "CONFIRMED")} className="text-emerald-500">
                               <CheckCircle2 className="h-4 w-4 mr-2" /> Confirm Booking
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleStatusUpdate(res._id, "COMPLETED")} className="text-blue-500">
                               <CheckCircle2 className="h-4 w-4 mr-2" /> Mark Completed
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleStatusUpdate(res._id, "CANCELLED")} className="text-rose-500">
                               <XCircle className="h-4 w-4 mr-2" /> Cancel Booking
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => handleDelete(res._id)} className="text-rose-600 focus:bg-rose-50">
                               <Trash2 className="h-4 w-4 mr-2" /> Delete Record
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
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
