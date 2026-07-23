import React from "react";
import { X, Bell, CheckCircle2, AlertCircle, Info, Trash2 } from "lucide-react";
import { PushNotification } from "../../types";

interface PushNotificationSystemProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: PushNotification[];
  onMarkAllRead: () => void;
  onClearAll: () => void;
  onTriggerTestNotif: (type: "delay" | "delivery") => void;
}

export const PushNotificationSystem: React.FC<PushNotificationSystemProps> = ({
  isOpen,
  onClose,
  notifications,
  onMarkAllRead,
  onClearAll,
  onTriggerTestNotif,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-96 bg-[#0B1F3A] border-l border-slate-700 shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
      
      {/* Header */}
      <div className="p-4 bg-[#08182D] border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bell className="w-5 h-5 text-[#FF7A00]" />
          <h3 className="text-sm font-bold text-white">Live Push Notifications</h3>
        </div>

        <button
          onClick={onClose}
          className="p-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Utility Toolbar */}
      <div className="px-4 py-2 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between text-xs">
        <button
          onClick={onMarkAllRead}
          className="text-[#FF7A00] font-semibold hover:underline"
        >
          Mark all as read
        </button>
        <button
          onClick={onClearAll}
          className="text-slate-400 hover:text-rose-400 flex items-center gap-1"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Clear All</span>
        </button>
      </div>

      {/* Simulation Test Buttons */}
      <div className="p-3 bg-slate-900/60 border-b border-slate-800 space-y-2">
        <div className="text-[10px] text-slate-400 font-bold uppercase">Test Simulation Triggers</div>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => onTriggerTestNotif("delay")}
            className="py-1.5 px-2 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 text-[11px] font-semibold border border-amber-500/30"
          >
            ⚡ Test Delay Alert
          </button>
          <button
            onClick={() => onTriggerTestNotif("delivery")}
            className="py-1.5 px-2 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 text-[11px] font-semibold border border-emerald-500/30"
          >
            ✓ Test Delivered Alert
          </button>
        </div>
      </div>

      {/* List */}
      <div className="flex-1 p-4 overflow-y-auto space-y-3">
        {notifications.length === 0 ? (
          <div className="text-center text-slate-500 text-xs py-12">
            No active push notifications
          </div>
        ) : (
          notifications.map((notif) => (
            <div
              key={notif.id}
              className={`p-3.5 rounded-2xl border transition-all ${
                notif.read
                  ? "bg-slate-900/60 border-slate-800 text-slate-400"
                  : "bg-slate-800/90 border-orange-500/40 text-slate-200 shadow-md"
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5">
                  {notif.type === "success" && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                  {notif.type === "warning" && <AlertCircle className="w-4 h-4 text-amber-400" />}
                  {notif.type === "info" && <Info className="w-4 h-4 text-blue-400" />}
                </div>

                <div className="flex-1">
                  <div className="text-xs font-bold text-white flex justify-between items-center">
                    <span>{notif.title}</span>
                    <span className="text-[9px] text-slate-500 font-mono">{notif.timestamp}</span>
                  </div>
                  <p className="text-xs mt-1 text-slate-300 leading-relaxed">{notif.message}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
};
