"use client";

import { useState } from "react";
import {
  Send, Paperclip, Phone, MoreVertical, Search,
  Check, CheckCheck, Image as ImageIcon, Smile
} from "lucide-react";

const conversations = [
  {
    id: "1",
    name: "James Wilson",
    avatar: "J",
    lastMessage: "The Rolls-Royce was absolutely perfect. Thank you!",
    time: "2m ago",
    unread: 0,
    online: false,
    bookingId: "BW-2024-0089"
  },
  {
    id: "2",
    name: "Sarah Chen",
    avatar: "S",
    lastMessage: "Can I extend the Lamborghini rental by one more day?",
    time: "1h ago",
    unread: 2,
    online: true,
    bookingId: "BW-2024-0090"
  },
  {
    id: "3",
    name: "Mohammed Al-Rashid",
    avatar: "M",
    lastMessage: "The yacht captain was excellent. Highly recommended.",
    time: "3h ago",
    unread: 0,
    online: false,
    bookingId: "BW-2024-0091"
  },
  {
    id: "4",
    name: "Bloomwheels Support",
    avatar: "B",
    lastMessage: "Your KYC verification has been approved.",
    time: "1d ago",
    unread: 0,
    online: true,
    bookingId: null
  },
];

const messages = [
  { id: "1", senderId: "them", content: "Hi! I'm interested in extending my rental.", time: "10:00 AM", read: true },
  { id: "2", senderId: "me", content: "Of course! Let me check availability for the extra day.", time: "10:05 AM", read: true },
  { id: "3", senderId: "them", content: "That would be great. What's the additional cost?", time: "10:06 AM", read: true },
  { id: "4", senderId: "me", content: "It would be $950 for the additional day plus the 15% platform fee.", time: "10:08 AM", read: true },
  { id: "5", senderId: "them", content: "Perfect, let's proceed with the extension.", time: "10:10 AM", read: false },
];

export default function ProMessagesPage() {
  const [selectedChat, setSelectedChat] = useState("2");
  const [messageInput, setMessageInput] = useState("");

  const currentChat = conversations.find(c => c.id === selectedChat);

  return (
    <div className="h-[calc(100vh-64px)] flex -m-8">
      {/* Sidebar */}
      <div className="w-80 border-r border-[#2a2a2a] flex flex-col bg-[#0a0a0a]">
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
          {conversations.map((chat) => (
            <button
              key={chat.id}
              onClick={() => setSelectedChat(chat.id)}
              className={`w-full p-4 flex items-center gap-3 hover:bg-white/5 transition-colors border-b border-[#2a2a2a] ${
                selectedChat === chat.id ? "bg-[rgba(212,175,55,0.05)] border-l-2 border-l-[#d4af37]" : ""
              }`}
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
                  <span className="text-[10px] text-[#d4af37] mt-1 inline-block">{chat.bookingId}</span>
                )}
              </div>
              {chat.unread > 0 && (
                <div className="w-5 h-5 rounded-full bg-[#d4af37] text-[#0a0a0a] text-xs font-bold flex items-center justify-center shrink-0">
                  {chat.unread}
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col bg-[#0a0a0a]">
        {/* Header */}
        <div className="p-4 border-b border-[#2a2a2a] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#d4af37] to-[#b8941f] flex items-center justify-center text-[#0a0a0a] font-bold">
              {currentChat?.avatar}
            </div>
            <div>
              <h3 className="text-sm font-medium text-white">{currentChat?.name}</h3>
              <div className="flex items-center gap-2">
                <span className="text-xs text-emerald-400">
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
              <div className={`max-w-[70%] px-4 py-3 rounded-2xl ${
                msg.senderId === "me" ? "bg-[#d4af37] text-[#0a0a0a]" : "bg-[#1a1a1a] text-white"
              }`}>
                <p className="text-sm">{msg.content}</p>
                <div className={`flex items-center justify-end gap-1 mt-1 ${
                  msg.senderId === "me" ? "text-[#0a0a0a]/60" : "text-[#666]"
                }`}>
                  <span className="text-[10px]">{msg.time}</span>
                  {msg.senderId === "me" && (
                    msg.read ? <CheckCheck className="w-3 h-3" /> : <Check className="w-3 h-3" />
                  )}
                </div>
              </div>
            </div>
          ))}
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
  );
}