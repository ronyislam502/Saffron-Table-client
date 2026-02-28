"use client";

import { useGetAllUsersQuery } from "@/redux/api/userApi";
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
  Users, 
  Mail, 
  Phone, 
  Calendar, 
  UserPlus,
  ShieldCheck,
  User as UserIcon,
  Ban,
  CheckCircle2
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export default function CustomersPage() {
  const { data: usersResponse, isLoading } = useGetAllUsersQuery({});
  const users = usersResponse?.data || [];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Customer Database</h1>
          <p className="text-muted-foreground mt-1 font-medium italic">
            Monitor and manage your restaurant's growing community.
          </p>
        </div>
        
        <Button className="rounded-xl font-bold shadow-lg shadow-primary/20 bg-primary hover:bg-primary/90 transition-all" variant="outline">
          <UserPlus className="h-4 w-4 mr-2" />
          Export Data
        </Button>
      </div>

      <Card className="border-none shadow-2xl bg-card/40 backdrop-blur-xl overflow-hidden">
        <CardHeader className="border-b border-border/50 bg-muted/20 px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-lg">
              <Users className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-xl">User Directory</CardTitle>
              <CardDescription>A complete list of registered users and their status.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/10">
              <TableRow className="hover:bg-transparent border-border/50">
                <TableHead className="pl-8 py-4 font-bold uppercase text-[10px] tracking-widest">Customer</TableHead>
                <TableHead className="font-bold uppercase text-[10px] tracking-widest">Contact Info</TableHead>
                <TableHead className="font-bold uppercase text-[10px] tracking-widest">Role</TableHead>
                <TableHead className="font-bold uppercase text-[10px] tracking-widest">Status</TableHead>
                <TableHead className="font-bold uppercase text-[10px] tracking-widest">Joined On</TableHead>
                <TableHead className="w-[100px] pr-8 text-right font-bold uppercase text-[10px] tracking-widest">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <AnimatePresence mode="popLayout">
                {isLoading ? (
                  <TableRow>
                    <TableCell colSpan={6} className="h-64 text-center">
                      <div className="flex flex-col items-center justify-center gap-4 text-muted-foreground animate-pulse">
                         <div className="h-8 w-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
                         <span className="font-bold italic">Loading Users...</span>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : users.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="h-64 text-center">
                      <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground">
                         <Users className="h-12 w-12 opacity-20" />
                         <span className="font-medium italic">No users registered yet.</span>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  users.map((user: any, index: number) => (
                    <motion.tr 
                      key={user?._id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.03 }}
                      className="group/row hover:bg-muted/20 transition-colors border-border/50"
                    >
                      <TableCell className="pl-8">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20 overflow-hidden">
                            {user?.avatar ? (
                              <img src={user?.avatar} className="w-full h-full object-cover" />
                            ) : (
                              <span className="text-primary font-bold text-sm">{user?.name?.charAt(0) || "U"}</span>
                            )}
                          </div>
                          <div className="flex flex-col">
                            <span className="text-sm font-bold">{user?.name}</span>
                            <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-medium">#{user?._id?.slice(-6)}</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-2 text-xs">
                             <Mail className="h-3 w-3 text-muted-foreground" />
                             <span>{user?.email}</span>
                          </div>
                          <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                             <Phone className="h-3 w-3" />
                             <span>{user?.phone || "No phone"}</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {user?.role?.toLowerCase() === "admin" ? (
                            <Badge className="bg-primary/10 text-primary border-primary/20 rounded-full px-2 py-0 font-bold text-[9px] uppercase tracking-widest">
                              <ShieldCheck className="h-2.5 w-2.5 mr-1" />
                              Admin
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="rounded-full px-2 py-0 font-bold text-[9px] uppercase tracking-widest text-muted-foreground border-muted-foreground/20">
                              Customer
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={cn(
                          "rounded-full px-2 py-0 font-bold text-[9px] uppercase tracking-widest border-none",
                          user?.status === "active" ? "bg-emerald-500/10 text-emerald-500" : "bg-rose-500/10 text-rose-500"
                        )}>
                          {user?.status === "active" ? <CheckCircle2 className="h-2.5 w-2.5 mr-1" /> : <Ban className="h-2.5 w-2.5 mr-1" />}
                          {user?.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="h-3 w-3 opacity-50" />
                          {user?.createdAt ? new Date(user?.createdAt).toLocaleDateString() : "N/A"}
                        </div>
                      </TableCell>
                      <TableCell className="pr-8 text-right">
                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full hover:bg-muted transition-all">
                          <Ban className="h-4 w-4 text-muted-foreground group-hover/row:text-rose-500 transition-colors" />
                        </Button>
                      </TableCell>
                    </motion.tr>
                  )
                ))}
              </AnimatePresence>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
