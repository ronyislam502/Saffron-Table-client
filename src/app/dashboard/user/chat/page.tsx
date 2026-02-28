"use client";

import { useState, useEffect, useRef } from "react";
import { useAppSelector } from "@/redux/hooks";
import { useCurrentUser } from "@/redux/features/authSlice";
import { useGetAllUsersQuery } from "@/redux/api/userApi";
import { useGetOrCreateChatMutation } from "@/redux/api/chatApi";
import { getSocket } from "@/lib/socket";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Loader2, Bot, User, Hash, MessageCircle, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function DashboardChatPage() {
  const user = useAppSelector(useCurrentUser);
  const { data: adminResponse, isLoading: isAdminLoading } = useGetAllUsersQuery({ role: "ADMIN" });
  const [getOrCreateChat] = useGetOrCreateChatMutation();
  
  const [chatId, setChatId] = useState<string | null>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const socket = getSocket();

  const admin = adminResponse?.data?.[0];

  useEffect(() => {
    if (user && admin && !chatId) {
      handleStartChat();
    }
  }, [user, admin]);

  useEffect(() => {
    if (chatId) {
      setMessages([]);
      socket.connect();
      socket.emit("joinRoom", { chatId });
      
      const onChatMessages = (msgs: any[]) => setMessages(msgs);
      const onReceiveMessage = (msg: any) => {
        if (String(msg.chatId) === String(chatId)) {
          setMessages((prev) => [...prev, msg]);
        }
      };

      socket.on("chatMessages", onChatMessages);
      socket.on("receiveMessage", onReceiveMessage);

      socket.emit("getMessages", { chatId });

      return () => {
        socket.off("receiveMessage", onReceiveMessage);
        socket.off("chatMessages", onChatMessages);
        socket.emit("leaveRoom", { chatId });
      };
    }
  }, [chatId]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleStartChat = async () => {
    if (!user || !admin) return;
    try {
      const res = await getOrCreateChat({ userId: user._id, adminId: admin._id }).unwrap();
      if (res.success) {
        setChatId(res.data?._id || null);
      }
    } catch (error) {
      console.error("Failed to start chat", error);
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !chatId || !user) return;

    socket.emit("sendMessage", {
      chatId,
      senderId: user._id,
      content: input,
    });
    setInput("");
  };

  if (isAdminLoading) {
    return (
      <div className="h-[calc(100vh-200px)] flex flex-col items-center justify-center space-y-4">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
        <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Connecting to Secure Subspace...</p>
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-160px)] flex flex-col space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
             <MessageCircle className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Support Terminal</h1>
            <div className="flex items-center gap-2 mt-1">
               <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
               <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Encrypted Channel: Active</p>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
           <Badge variant="outline" className="px-4 py-1.5 rounded-full border-muted-foreground/20 bg-muted/20 text-muted-foreground font-black text-[10px] uppercase tracking-widest">
              Uplink ID: #{chatId?.slice(-6) || "PENDING"}
           </Badge>
        </div>
      </div>

      <div className="flex-grow grid grid-cols-1 lg:grid-cols-4 gap-8 min-h-0">
        {/* Sidebar Info */}
        <div className="hidden lg:flex flex-col gap-6">
           <Card className="border-none shadow-lg bg-card/50 backdrop-blur-sm p-6 space-y-6">
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Chat Protocol</h3>
              <div className="space-y-6">
                <div className="flex gap-3">
                   <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20 shrink-0">
                      <Bot className="h-4 w-4 text-primary" />
                   </div>
                   <div>
                      <p className="text-xs font-bold">Secure Routing</p>
                      <p className="text-[10px] text-muted-foreground leading-relaxed">Your conversation is 100% private and handles only by authorized admins.</p>
                   </div>
                </div>
                <div className="flex gap-3">
                   <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20 shrink-0">
                      <Hash className="h-4 w-4 text-primary" />
                   </div>
                   <div>
                      <p className="text-xs font-bold">Transaction History</p>
                      <p className="text-[10px] text-muted-foreground leading-relaxed">Admins can see your recent order history to provide context-aware help.</p>
                   </div>
                </div>
                <div className="flex gap-3">
                   <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20 shrink-0">
                      <AlertCircle className="h-4 w-4 text-primary" />
                   </div>
                   <div>
                      <p className="text-xs font-bold">Fast Response</p>
                      <p className="text-[10px] text-muted-foreground leading-relaxed">Our average response time for dashboard chat is under 30 minutes.</p>
                   </div>
                </div>
              </div>
           </Card>

           <div className="mt-auto bg-primary/5 border border-primary/10 rounded-3xl p-6 text-center">
              <p className="text-[10px] font-black uppercase tracking-widest text-primary mb-2">Need immediate help?</p>
              <p className="text-xs font-medium text-muted-foreground mb-4">You can always find us in the physical restaurant at Culinary Ave.</p>
              <Button size="sm" variant="outline" className="w-full rounded-xl border-primary/20 hover:bg-primary hover:text-white font-black text-[9px] uppercase tracking-widest">
                View Location
              </Button>
           </div>
        </div>

        {/* Chat Interface */}
        <Card className="lg:col-span-3 border-none shadow-2xl bg-card overflow-hidden flex flex-col relative group">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary/50 via-primary to-primary/50 opacity-20" />
          
          <div 
            ref={scrollRef}
            className="flex-grow overflow-y-auto p-8 space-y-6 bg-muted/10 custom-scrollbar"
          >
            {messages.length === 0 ? (
               <div className="h-full flex flex-col items-center justify-center text-center space-y-6 opacity-30">
                  <div className="h-24 w-24 rounded-full border-4 border-dashed border-primary flex items-center justify-center animate-[spin_10s_linear_infinite]">
                     <MessageCircle className="h-10 w-10 text-primary" />
                  </div>
                  <div>
                    <p className="text-lg font-black uppercase tracking-[0.2em]">Silence in the terminal</p>
                    <p className="text-xs font-bold">Send a message to initiate a secure support session.</p>
                  </div>
               </div>
            ) : (
              messages.map((msg, i) => {
                const isMe = String(msg.sender?._id || msg.sender) === String(user?._id);
                return (
                  <div 
                    key={i} 
                    className={cn(
                      "flex gap-4",
                      isMe ? "flex-row-reverse" : "flex-row"
                    )}
                  >
                    <div className={cn(
                      "h-10 w-10 rounded-2xl flex items-center justify-center shrink-0 border-2 shadow-lg",
                      isMe ? "bg-primary border-primary/20" : "bg-card border-border/50"
                    )}>
                      {isMe ? <User className="h-5 w-5 text-white" /> : <Bot className="h-5 w-5 text-primary" />}
                    </div>
                    
                    <div className={cn(
                      "flex flex-col max-w-[80%]",
                      isMe ? "items-end" : "items-start"
                    )}>
                      <div className={cn(
                        "px-6 py-4 rounded-[2rem] text-sm font-medium leading-relaxed shadow-xl",
                        isMe 
                          ? "bg-primary text-white rounded-tr-none" 
                          : "bg-background border border-border/50 text-foreground rounded-tl-none"
                      )}>
                        {msg.content}
                      </div>
                      <span className="text-[10px] mt-2 font-black text-muted-foreground/40 uppercase tracking-widest px-2">
                        {new Intl.DateTimeFormat('en-US', { hour: '2-digit', minute: '2-digit' }).format(new Date(msg.createdAt))}
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <form onSubmit={handleSendMessage} className="p-6 bg-muted/20 border-t border-border/50 flex gap-4">
            <Input
              placeholder="Type your message for the concierge..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="h-14 bg-background border-none rounded-2xl px-6 text-sm font-medium italic focus-visible:ring-primary/20 shadow-inner"
            />
            <Button type="submit" className="h-14 w-14 rounded-2xl shadow-xl shadow-primary/20 shrink-0 group">
              <Send className="h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
