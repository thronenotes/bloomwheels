"use client";

import { useState, useRef, useEffect } from "react";
import { 
  Send, Paperclip, Phone, MoreVertical, Search, 
  Car, Ship, Plane, Anchor, Wind, Bus, Bike, Gem,
  Check, CheckCheck, Image as ImageIcon, Smile
} from "lucide-react";

const categoryIcons: Record<string, any> = {
  CAR: Car, BOAT: Ship, YACHT: Anchor, AIRCRAFT: Plane, HELICOPTER: Wind, RV: Bus, MOTORCYCLE: Bike, SPECIALTY: Gem,
};

const conversations = [
  { 
    id: "1", 
    name: "Prestige Motors", 
    avatar: "P", 
    lastMessage: "Your Rolls-Royce is ready for pickup tomorrow at 9 AM", 
    time: "2m ago", 
    unread: 2, 
    online: true,
    category: "CAR",
    bookingId: "BW-2024-0001"
  },
  { 
    id: "2", 
    name: "Ocean Elite", 
    avatar: "O", 
    lastMessage: "The yacht captain will meet you at the marina", 
    time: "1h ago", 
    unread: 0, 
    online: true,
    category: "YACHT",
    bookingId: "BW-2024-0002"
  },
  { 
    id: "3", 
    name: "Bloomwheels Support", 
    avatar: "B", 
    lastMessage: "How can we help you today?", 
    time: "2h ago", 
    unread: 0, 
    online: true,
    category: "SPECIALTY",
    bookingId: null
  },
  { 
    id: "4", 
    name: "SkyLux Aviation", 
    avatar: "S", 
    lastMessage: "Flight plan confirmed for your jet charter", 
    time: "1d ago", 
    unread: 0, 
    online: false,
    category: "AIRCRAFT",
    bookingId: "BW-2024-0003"
  },
];

const messages = [
  { id: "1", senderId: "them", content: "Hi! Your booking for the Rolls-Royce Phantom is confirmed.", time: "10:00 AM", read: true },
  { id: "2", senderId: "me", content: "Great! What time should I arrive for pickup?", time: "10:05 AM", read: true },
  { id: "3", senderId: "them", content: "Please arrive at 9:00 AM. The vehicle will be ready and fully fueled.", time: "10:06 AM", read: true },
  { id: "4", senderId: "me", content: "Perfect. Is there anything specific I need to bring?", time: "10:08 AM", read: true },
  { id: "5", senderId: "them", content: "Just your driver's license and the credit card used for booking. We'll handle the rest!", time: "10:10 AM", read: false },
  { id: "6", senderId: "them", content: "Also, please note that premium fuel only is required. We'll provide the first full tank.", time: "10:11 AM", read: false },
];

export default function MessagesPage() {
  const [selectedChat, setSelectedChat] = useState("1");
  const [messageInput, setMessageInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => { 
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); 
  }, []);

  const currentChat = conversations.find(c => c.id === selectedChat);
  const CategoryIcon = currentChat ? (categoryIcons[currentChat.category] || Car) : Car;

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto h-[calc(100vh-64px)] flex">
        {/* Sidebar */}
        <div className="w-80 border-r border-[#2a2a2a] flex flex-col">
          <div className="p-4 border-b border-[#2a2a2a]">
            <h2 className="text-xl font-bold text-white mb-4">Messages</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#666]" />
              <input 
                type="text" 
                placeholder="Search conversations..." 
                className="w-full pl-10 pr-4 py-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white placeholder-[#666] text-sm focus:outline-none focus:border-[#d4af37]/50" 
              />
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto">
            {conversations.map((chat) => {
              const ChatIcon = categoryIcons[chat.category] || Car;
              return (
                <button 
                  key={chat.id} 
                  onClick={() => setSelectedChat(chat.id)}
                  className={`w-full p-4 flex items-center gap-3 hover:bg-white/5 transition-colors border-b border-[#2a2a2a] ${selectedChat === chat.id ? "bg-[rgba(212,175,55,0.05)] border-l-2 border-l-[#d4af37]" : ""}`}
                >
                  <div className="relative">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#d4af37] to-[#b8941f] flex items-center justify-center text-[#0a0a0a] font-bold">
                      {chat.avatar}
                    </div>
                    {chat.online && <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-[#0a0a0a]" />}
                  </div>
                  <div className="flex-1 text-left min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="text-sm font-medium text-white truncate">{chat.name}</h4>
                      <span className="text-xs text-[#666] shrink-0 ml-2">{chat.time}</span>
                    </div>
                    <p className="text-xs text-[#a0a0a0] truncate">{chat.lastMessage}</p>
                    {chat.bookingId && (
                      <span className="text-[10px] text-[#d4af37] mt-1 inline-block">Booking: {chat.bookingId}</span>
                    )}
                  </div>
                  {chat.unread > 0 && (
                    <div className="w-5 h-5 rounded-full bg-[#d4af37] text-[#0a0a0a] text-xs font-bold flex items-center justify-center shrink-0">
                      {chat.unread}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <div className="p-4 border-b border-[#2a2a2a] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#d4af37] to-[#b8941f] flex items-center justify-center text-[#0a0a0a] font-bold">
                {currentChat?.avatar}
              </div>
              <div>
                <h3 className="text-sm font-medium text-white">{currentChat?.name}</h3>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-emerald-400 flex items-center gap-1">
                    {currentChat?.online ? "Online" : "Offline"}
                  </span>
                  {currentChat?.bookingId && (
                    <span className="text-xs text-[#d4af37]">{currentChat.bookingId}</span>
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-white/5 rounded-lg transition-colors">
                <Phone className="w-5 h-5 text-[#a0a0a0]" />
              </button>
              <button className="p-2 hover:bg-white/5 rounded-lg transition-colors">
                <MoreVertical className="w-5 h-5 text-[#a0a0a0]" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            <div className="text-center py-4">
              <span className="text-xs text-[#666] px-3 py-1 bg-[#1a1a1a] rounded-full">Today</span>
            </div>
            
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.senderId === "me" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[70%] px-4 py-3 rounded-2xl ${msg.senderId === "me" ? "bg-[#d4af37] text-[#0a0a0a]" : "bg-[#1a1a1a] text-white"}`}>
                  <p className="text-sm">{msg.content}</p>
                  <div className={`flex items-center justify-end gap-1 mt-1 ${msg.senderId === "me" ? "text-[#0a0a0a]/60" : "text-[#666]"}`}>
                    <span className="text-[10px]">{msg.time}</span>
                    {msg.senderId === "me" && (
                      msg.read ? <CheckCheck className="w-3 h-3" /> : <Check className="w-3 h-3" />
                    )}
                  </div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-[#2a2a2a]">
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-white/5 rounded-lg transition-colors">
                <Paperclip className="w-5 h-5 text-[#a0a0a0]" />
              </button>
              <button className="p-2 hover:bg-white/5 rounded-lg transition-colors">
                <ImageIcon className="w-5 h-5 text-[#a0a0a0]" />
              </button>
              <input 
                type="text" 
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 px-4 py-2.5 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white placeholder-[#666] text-sm focus:outline-none focus:border-[#d4af37]/50"
              />
              <button className="p-2 hover:bg-white/5 rounded-lg transition-colors">
                <Smile className="w-5 h-5 text-[#a0a0a0]" />
              </button>
              <button className="p-2.5 bg-[#d4af37] rounded-xl hover:bg-[#f4e4ba] transition-colors">
                <Send className="w-5 h-5 text-[#0a0a0a]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}