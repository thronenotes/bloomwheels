"use client";

import { useState } from "react";
import { Send, Paperclip, Search, MessageSquare } from "lucide-react";

export default function ProMessagesPage() {
  const [search, setSearch] = useState("");
  const [messageInput, setMessageInput] = useState("");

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
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search conversations..."
              className="w-full pl-10 pr-4 py-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white placeholder-[#666] text-sm focus:outline-none focus:border-[#d4af37]/50"
            />
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center p-6 text-center text-sm text-[#666]">
          No conversations yet. Messages from renters will appear here once a booking is requested.
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col bg-[#0a0a0a]">
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
          <MessageSquare className="w-12 h-12 text-[#2a2a2a] mb-4" />
          <h3 className="text-lg font-medium text-white mb-2">Select a Conversation</h3>
          <p className="text-sm text-[#666] max-w-sm">
            Real-time messaging between hosts and renters will populate here once active bookings start.
          </p>
        </div>

        {/* Input */}
        <div className="p-4 border-t border-[#2a2a2a]">
          <div className="flex items-center gap-2">
            <button disabled className="p-2 rounded-lg opacity-40 cursor-not-allowed">
              <Paperclip className="w-5 h-5 text-[#a0a0a0]" />
            </button>
            <input
              type="text"
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
              disabled
              placeholder="No active conversation selected..."
              className="flex-1 px-4 py-2.5 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white placeholder-[#666] text-sm opacity-60 cursor-not-allowed"
            />
            <button disabled className="p-2.5 bg-[#d4af37] rounded-xl opacity-40 cursor-not-allowed">
              <Send className="w-5 h-5 text-[#0a0a0a]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}