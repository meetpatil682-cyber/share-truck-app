import React, { useState } from "react";
import { X, Send, Image, Mic, Phone, ShieldCheck, CheckCheck } from "lucide-react";
import { ChatMessage, UserRole } from "../../types";

interface LiveChatDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  activeRole: UserRole;
}

export const LiveChatDrawer: React.FC<LiveChatDrawerProps> = ({
  isOpen,
  onClose,
  messages,
  onSendMessage,
  activeRole,
}) => {
  const [textInput, setTextInput] = useState("");

  if (!isOpen) return null;

  const quickChips = [
    "Where are you currently?",
    "OTP generated for gate entry",
    "Cargo loaded securely!",
    "Estimated arrival in 30 mins",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!textInput.trim()) return;
    onSendMessage(textInput);
    setTextInput("");
  };

  const handleChipClick = (chip: string) => {
    onSendMessage(chip);
  };

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-96 bg-[#0B1F3A] border-l border-slate-700 shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
      
      {/* Header */}
      <div className="p-4 bg-[#08182D] border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=250"
              alt="Driver"
              className="w-10 h-10 rounded-full object-cover border-2 border-[#FF7A00]"
            />
            <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#0B1F3A]" />
          </div>

          <div>
            <div className="text-sm font-bold text-white flex items-center gap-1.5">
              <span>Rajesh Kumar</span>
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            </div>
            <div className="text-[10px] text-slate-400 font-mono">Truck #MH12AB1234 • Live Driver</div>
          </div>
        </div>

        <button
          onClick={onClose}
          className="p-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Messages Scroll Body */}
      <div className="flex-1 p-4 overflow-y-auto space-y-3">
        {messages.map((msg) => {
          const isMe =
            (activeRole === "customer" && msg.senderRole === "customer") ||
            (activeRole === "driver" && msg.senderRole === "driver");

          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isMe ? "items-end" : "items-start"}`}
            >
              <div className="text-[10px] text-slate-400 mb-1 font-medium">{msg.senderName}</div>
              <div
                className={`max-w-[80%] p-3 rounded-2xl text-xs leading-relaxed ${
                  isMe
                    ? "bg-[#FF7A00] text-white rounded-br-none shadow-md"
                    : "bg-slate-800 text-slate-200 border border-slate-700/80 rounded-bl-none"
                }`}
              >
                {msg.text}
              </div>
              <div className="text-[9px] text-slate-500 mt-1 flex items-center gap-1">
                <span>{msg.timestamp}</span>
                {isMe && <CheckCheck className="w-3 h-3 text-emerald-400" />}
              </div>
            </div>
          );
        })}
      </div>

      {/* Pre-set Quick Chips */}
      <div className="p-2 bg-slate-900/80 border-t border-slate-800 overflow-x-auto flex gap-2">
        {quickChips.map((chip, idx) => (
          <button
            key={idx}
            onClick={() => handleChipClick(chip)}
            className="px-3 py-1 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] font-medium whitespace-nowrap border border-slate-700 shrink-0"
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Input Box */}
      <form onSubmit={handleSubmit} className="p-3 bg-[#08182D] border-t border-slate-800 flex items-center gap-2">
        <input
          type="text"
          value={textInput}
          onChange={(e) => setTextInput(e.target.value)}
          placeholder="Write message to driver..."
          className="flex-1 bg-slate-800 border border-slate-700 text-white text-xs rounded-xl px-4 py-2.5 outline-none focus:border-[#FF7A00]"
        />

        <button
          type="submit"
          className="p-2.5 rounded-xl bg-[#FF7A00] hover:bg-orange-600 text-white shadow-md cursor-pointer"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>

    </div>
  );
};
