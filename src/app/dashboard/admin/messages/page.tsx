"use client";

import { useGetAllContactMessagesQuery } from "@/redux/api/contactApi";
import { useGetAllChatsQuery } from "@/redux/api/chatApi";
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
  Mail, 
  User, 
  Clock, 
  MessageSquare,
  Search,
  MoreVertical,
  CheckCircle2,
  Trash2,
  Eye,
  ExternalLink
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Link from "next/link";
import { useCurrentUser } from "@/redux/features/authSlice";
import { useAppSelector } from "@/redux/hooks";

export default function AdminMessagesPage() {
  const currentUser = useAppSelector(useCurrentUser);
  const { data: messagesResponse, isLoading: isMessagesLoading } = useGetAllContactMessagesQuery({});
  const { data: chatsResponse, isLoading: isChatsLoading } = useGetAllChatsQuery();
  
  const messages = messagesResponse?.data || [];
  const chats = chatsResponse?.data || [];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Support Hub</h1>
          <p className="text-muted-foreground mt-1 font-medium italic">
            Manage customer inquiries and live chat records in one place.
          </p>
        </div>
      </div>

      <Tabs defaultValue="inquiries" className="w-full">
        <TabsList className="bg-muted/50 p-1 rounded-xl mb-6">
          <TabsTrigger value="inquiries" className="rounded-lg px-6 py-2 transition-all">
            <Mail className="h-4 w-4 mr-2" />
            Inquiries
          </TabsTrigger>
          <TabsTrigger value="chats" className="rounded-lg px-6 py-2 transition-all">
            <MessageSquare className="h-4 w-4 mr-2" />
            Chat History
          </TabsTrigger>
        </TabsList>

        <TabsContent value="inquiries" className="mt-0 outline-none">
          <Card className="border-none shadow-2xl bg-card/40 backdrop-blur-xl overflow-hidden">
            <CardHeader className="border-b border-border/50 bg-muted/20 px-8 py-6">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-xl">Form Inquiries</CardTitle>
                  <CardDescription>Recent messages received from the contact form.</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader className="bg-muted/10">
                  <TableRow className="hover:bg-transparent border-border/50">
                    <TableHead className="pl-8 py-4 font-bold uppercase text-[10px] tracking-widest text-muted-foreground/70">From</TableHead>
                    <TableHead className="font-bold uppercase text-[10px] tracking-widest text-muted-foreground/70">Subject</TableHead>
                    <TableHead className="font-bold uppercase text-[10px] tracking-widest text-muted-foreground/70">Date</TableHead>
                    <TableHead className="font-bold uppercase text-[10px] tracking-widest text-muted-foreground/70">Status</TableHead>
                    <TableHead className="pr-8 text-right font-bold uppercase text-[10px] tracking-widest text-muted-foreground/70">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <AnimatePresence mode="popLayout">
                    {isMessagesLoading ? (
                      <TableRow>
                        <TableCell colSpan={5} className="h-64 text-center">
                          <div className="flex flex-col items-center justify-center gap-4 text-muted-foreground animate-pulse">
                            <div className="h-8 w-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
                            <span className="font-bold italic">Checking inbox...</span>
                          </div>
                        </TableCell>
                      </TableRow>
                    ) : messages.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={5} className="h-64 text-center">
                          <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground">
                            <MessageSquare className="h-12 w-12 opacity-20" />
                            <span className="font-medium italic">Your inbox is empty.</span>
                          </div>
                        </TableCell>
                      </TableRow>
                    ) : (
                      messages.map((msg: any, index: number) => (
                        <motion.tr 
                          key={msg._id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.03 }}
                          className="group/row hover:bg-muted/20 transition-colors border-border/50"
                        >
                          <TableCell className="pl-8">
                            <div className="flex flex-col">
                              <span className="text-sm font-bold">{msg.name}</span>
                              <span className="text-[10px] text-muted-foreground">{msg.email}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <span className="text-sm font-medium line-clamp-1 max-w-[200px]">{msg.subject}</span>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <Clock className="h-3 w-3" />
                              {new Date(msg.createdAt).toLocaleDateString()}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline" className={msg.isRead ? "bg-muted text-muted-foreground" : "bg-primary/10 text-primary border-primary/20"}>
                              {msg.isRead ? "READ" : "UNREAD"}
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
                                <DropdownMenuItem className="flex items-center gap-2">
                                  <Eye className="h-4 w-4" /> View Message
                                </DropdownMenuItem>
                                <DropdownMenuItem className="flex items-center gap-2 text-emerald-500">
                                  <CheckCircle2 className="h-4 w-4" /> Mark as Read
                                </DropdownMenuItem>
                                <DropdownMenuItem className="flex items-center gap-2 text-rose-500">
                                  <Trash2 className="h-4 w-4" /> Delete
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
        </TabsContent>

        <TabsContent value="chats" className="mt-0 outline-none">
          <Card className="border-none shadow-2xl bg-card/40 backdrop-blur-xl overflow-hidden">
            <CardHeader className="border-b border-border/50 bg-muted/20 px-8 py-6">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <MessageSquare className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-xl">Chat Records</CardTitle>
                  <CardDescription>History of live communication with customers.</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader className="bg-muted/10">
                  <TableRow className="hover:bg-transparent border-border/50">
                    <TableHead className="pl-8 py-4 font-bold uppercase text-[10px] tracking-widest text-muted-foreground/70">Customer</TableHead>
                    <TableHead className="font-bold uppercase text-[10px] tracking-widest text-muted-foreground/70">Last Message</TableHead>
                    <TableHead className="font-bold uppercase text-[10px] tracking-widest text-muted-foreground/70">Last Activity</TableHead>
                    <TableHead className="pr-8 text-right font-bold uppercase text-[10px] tracking-widest text-muted-foreground/70">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <AnimatePresence mode="popLayout">
                    {isChatsLoading ? (
                      <TableRow>
                        <TableCell colSpan={4} className="h-64 text-center">
                          <div className="flex flex-col items-center justify-center gap-4 text-muted-foreground animate-pulse">
                            <div className="h-8 w-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
                            <span className="font-bold italic">Loading chat history...</span>
                          </div>
                        </TableCell>
                      </TableRow>
                    ) : chats.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={4} className="h-64 text-center">
                          <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground">
                            <MessageSquare className="h-12 w-12 opacity-20" />
                            <span className="font-medium italic">No chat records found.</span>
                          </div>
                        </TableCell>
                      </TableRow>
                    ) : (
                      chats.map((chat: any, index: number) => {
                        const customer = chat.participants.find((p: any) => p._id !== currentUser?._id);
                        return (
                          <motion.tr 
                            key={chat._id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.03 }}
                            className="group/row hover:bg-muted/20 transition-colors border-border/50"
                          >
                            <TableCell className="pl-8">
                              <div className="flex items-center gap-3">
                                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
                                  <span className="text-primary text-xs font-bold">{customer?.name?.charAt(0) || "C"}</span>
                                </div>
                                <div className="flex flex-col">
                                  <span className="text-sm font-bold">{customer?.name || "Customer"}</span>
                                  <span className="text-[10px] text-muted-foreground">{customer?.email}</span>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <span className="text-sm font-medium line-clamp-1 max-w-[250px]">{chat.lastMessage || "No messages yet"}</span>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <Clock className="h-3 w-3" />
                                {new Date(chat.updatedAt).toLocaleString()}
                              </div>
                            </TableCell>
                            <TableCell className="pr-8 text-right">
                              <Link href={`/dashboard/admin/chat?chatId=${chat._id}`}>
                                <Button variant="ghost" size="sm" className="rounded-xl hover:bg-primary/10 hover:text-primary gap-2">
                                  <ExternalLink className="h-4 w-4" />
                                  View Chat
                                </Button>
                              </Link>
                            </TableCell>
                          </motion.tr>
                        );
                      })
                    )}
                  </AnimatePresence>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

