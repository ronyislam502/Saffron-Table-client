"use client";

import { useState, useEffect, useRef } from "react";
import { useAppSelector } from "@/redux/hooks";
import { useCurrentUser } from "@/redux/features/authSlice";
import { 
  useGetAllChatsQuery, 
  useGetMessagesQuery 
} from "@/redux/api/chatApi";
import { getSocket } from "@/lib/socket";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Search, 
  MessageSquare, 
  Send, 
  User, 
  MoreVertical, 
  Phone, 
  Video, 
  Info,
  Clock,
  CheckCheck
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

import { useSearchParams } from "next/navigation";

export default function AdminChatPage() {
  const searchParams = useSearchParams();
  const chatIdFromUrl = searchParams.get("chatId");
  
  const currentUser = useAppSelector(useCurrentUser);
  const { data: chatsResponse, isLoading: isChatsLoading } = useGetAllChatsQuery();
  const [selectedChatId, setSelectedChatId] = useState<string | null>(chatIdFromUrl);
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const socket = getSocket();

  const chats = chatsResponse?.data || [];
  const selectedChat = chats.find(c => c._id === selectedChatId);
  const chatPartner = selectedChat?.participants.find((p: any) => p._id !== currentUser?._id);

  if (!currentUser || currentUser.role !== "ADMIN") return null;

  useEffect(() => {
    if (chatIdFromUrl) {
      setSelectedChatId(chatIdFromUrl);
    }
  }, [chatIdFromUrl]);

  useEffect(() => {
    if (selectedChatId) {
      setMessages([]); // Clear previous messages
      socket.connect();
      socket.emit("joinRoom", { chatId: selectedChatId });

      const onChatMessages = (msgs: any[]) => setMessages(msgs);
      const onReceiveMessage = (msg: any) => {
        // Use String() for robust comparison of MongoDB ObjectIds
        if (String(msg.chatId) === String(selectedChatId)) {
          setMessages((prev) => [...prev, msg]);
        }
      };

      socket.on("chatMessages", onChatMessages);
      socket.on("receiveMessage", onReceiveMessage);

      socket.emit("getMessages", { chatId: selectedChatId });

      return () => {
        socket.off("receiveMessage", onReceiveMessage);
        socket.off("chatMessages", onChatMessages);
        socket.emit("leaveRoom", { chatId: selectedChatId });
      };
    }
  }, [selectedChatId]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !selectedChatId || !currentUser) return;

    socket.emit("sendMessage", {
      chatId: selectedChatId,
      senderId: currentUser._id,
      content: input,
    });
    setInput("");
  };

  return (
    <div className="h-[calc(100vh-120px)] flex gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Sidebar: Chat List */}
      <div className="w-80 flex flex-col gap-6 shrink-0">
        <h1 className="text-3xl font-black italic tracking-tight uppercase">Support <span className="text-primary italic">Desk</span></h1>
        
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <Input 
            placeholder="Search Transmissions..." 
            className="pl-11 bg-card/40 border-none rounded-2xl h-12 italic font-medium focus-visible:ring-primary/20"
          />
        </div>

        <Card className="flex-grow border-none shadow-2xl bg-card/40 backdrop-blur-xl rounded-[2.5rem] overflow-hidden">
          <CardContent className="p-0 flex flex-col h-full">
             <div className="p-6 border-b border-border/50 bg-muted/20">
                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Active Streams ({chats.length})</span>
             </div>
             <div className="flex-grow overflow-y-auto custom-scrollbar">
                {isChatsLoading ? (
                  <div className="p-8 text-center animate-pulse italic text-sm">Syncing frequencies...</div>
                ) : chats.map((chat) => {
                  const partner = chat.participants.find((p: any) => p._id !== currentUser?._id);
                  return (
                    <button
                      key={chat._id}
                      onClick={() => setSelectedChatId(chat._id)}
                      className={cn(
                        "w-full p-4 flex gap-4 transition-all border-l-4",
                        selectedChatId === chat._id 
                          ? "bg-primary/10 border-primary" 
                          : "border-transparent hover:bg-muted/30"
                      )}
                    >
                      <div className="h-12 w-12 rounded-2xl bg-muted overflow-hidden shrink-0 border border-border/50">
                         {partner?.avatar ? (
                           <img src={partner.avatar} className="h-full w-full object-cover" />
                         ) : (
                           <div className="h-full w-full flex items-center justify-center bg-primary/20 text-primary font-bold">
                             {partner?.name?.[0]}
                           </div>
                         )}
                      </div>
                      <div className="flex-grow text-left">
                        <div className="flex justify-between items-start">
                          <h4 className="font-bold text-sm truncate max-w-[120px]">{partner?.name || "Anonymous User"}</h4>
                          <span className="text-[9px] font-bold text-muted-foreground uppercase">
                             {new Date(chat.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground line-clamp-1 italic mt-0.5">
                          {chat.lastMessage || "No messages yet"}
                        </p>
                      </div>
                    </button>
                  );
                })}
             </div>
          </CardContent>
        </Card>
      </div>

      {/* Main: Chat Area */}
      <Card className="flex-grow border-none shadow-2xl bg-card/40 backdrop-blur-xl rounded-[2.5rem] overflow-hidden flex flex-col">
          {selectedChatId ? (
            <>
              {/* Toolbar */}
              <div className="p-6 border-b border-border/50 bg-muted/40 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-2xl bg-primary flex items-center justify-center text-white font-black text-xl shadow-lg shadow-primary/20">
                     {chatPartner?.name?.[0] || "?"}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{chatPartner?.name || "Transmission Active"}</h3>
                    <p className="text-[10px] font-black italic uppercase tracking-widest text-emerald-500">Secure Protocol Active</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" className="rounded-xl"><Phone className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon" className="rounded-xl"><Video className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon" className="rounded-xl"><Info className="h-4 w-4" /></Button>
                  <div className="h-6 w-[1px] bg-border/50 mx-2" />
                  <Button variant="ghost" size="icon" className="rounded-xl"><MoreVertical className="h-4 w-4" /></Button>
                </div>
              </div>

              {/* Messages Area */}
              <div 
                ref={scrollRef}
                className="flex-grow overflow-y-auto p-8 space-y-6 custom-scrollbar bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-muted/5 to-transparent"
              >
                {messages.map((msg, i) => {
                  const isMe = String(msg.sender?._id || msg.sender) === String(currentUser?._id);
                  const senderName = msg.sender?.name || (isMe ? "Me" : chatPartner?.name || "Customer");
                  const senderAvatar = msg.sender?.avatar || (isMe ? currentUser.avatar : chatPartner?.avatar);

                  return (
                    <div key={i} className={cn(
                      "flex gap-3",
                      isMe ? "flex-row-reverse" : "flex-row"
                    )}>
                      {!isMe && (
                        <div className="h-8 w-8 rounded-full bg-muted overflow-hidden shrink-0 mt-1 border border-border/50">
                          {senderAvatar ? (
                            <img src={senderAvatar} className="h-full w-full object-cover" />
                          ) : (
                            <div className="h-full w-full flex items-center justify-center bg-primary/10 text-primary text-[10px] font-bold">
                              {senderName?.charAt(0)}
                            </div>
                          )}
                        </div>
                      )}
                      
                      <div className={cn(
                        "flex flex-col max-w-[70%]",
                        isMe ? "items-end" : "items-start"
                      )}>
                        <div className={cn(
                          "px-6 py-4 rounded-[2rem] text-sm font-medium leading-relaxed shadow-xl",
                          isMe 
                            ? "bg-primary text-primary-foreground rounded-tr-none shadow-primary/10" 
                            : "bg-card border border-border/50 text-foreground rounded-tl-none shadow-card"
                        )}>
                          {msg.content}
                        </div>
                        <div className="flex items-center gap-2 mt-2 px-2">
                           <Clock className="h-3 w-3 text-muted-foreground/40" />
                           <span className="text-[9px] font-bold text-muted-foreground/60 uppercase">
                              {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                           </span>
                           {isMe && <CheckCheck className="h-3 w-3 text-primary/60" />}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Message Input */}
              <div className="p-8 bg-muted/40 border-t border-border/50">
                <form onSubmit={handleSendMessage} className="relative">
                  <Input 
                    placeholder="Enter your transmission..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className="pr-20 bg-card border-none rounded-[1.5rem] h-16 shadow-inner italic font-medium p-6 focus-visible:ring-primary/20 text-lg"
                  />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
                    <Button 
                      type="submit" 
                      className="rounded-xl h-10 px-6 shadow-lg shadow-primary/20 bg-primary hover:bg-primary/90 transition-all active:scale-95"
                    >
                      Process <Send className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </form>
              </div>
            </>
          ) : (
            <div className="h-full flex flex-col items-center justify-center p-12 text-center space-y-6">
              <div className="h-24 w-24 rounded-[2rem] bg-muted flex items-center justify-center animate-pulse">
                <MessageSquare className="h-10 w-10 text-muted-foreground/20" />
              </div>
              <div className="space-y-2">
                <h2 className="text-3xl font-black italic tracking-tight uppercase">Terminal <span className="text-primary">Standby</span></h2>
                <p className="text-muted-foreground italic max-w-sm text-sm font-medium">
                  Select a frequency from back-end signals to initiate a secure customer engagement protocol.
                </p>
              </div>
            </div>
          )}
      </Card>
    </div>
  );
}
