import React, { useState } from "react";
import { Truck, Bell, MessageSquare, ChevronDown, User, ShieldCheck, Menu, X, ArrowRight } from "lucide-react";
import { UserRole, PushNotification } from "../../types";

interface NavbarProps {
  activeRole: UserRole;
  onSelectRole: (role: UserRole) => void;
  unreadNotifCount: number;
  onToggleNotifs: () => void;
  onToggleChat: () => void;
  onOpenBooking: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeRole,
  onSelectRole,
  unreadNotifCount,
  onToggleNotifs,
  onToggleChat,
  onOpenBooking,
  onNavigateSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);

  const navLinks = [
    { name: "Home", id: "home" },
    { name: "Solutions", id: "features" },
    { name: "Calculator", id: "calculator" },
    { name: "Live Tracking", id: "tracking" },
    { name: "Sustainability", id: "sustainability" },
    { name: "Portals", id: "portals" },
    { name: "Pricing", id: "pricing" },
    { name: "About", id: "about" },
    { name: "Contact", id: "contact" },
  ];

  const handleLinkClick = (id: string) => {
    onNavigateSection(id);
    setMobileMenuOpen(false);
  };

  const getRoleLabel = (r: UserRole) => {
    switch (r) {
      case "customer":
        return "Shipper Portal";
      case "business":
        return "Business Enterprise";
      case "driver":
        return "Driver Fleet Portal";
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0B1F3A]/90 backdrop-blur-xl border-b border-slate-800/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div 
          onClick={() => handleLinkClick("home")}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-[#FF7A00] to-orange-400 p-[1px] shadow-lg shadow-orange-500/20 group-hover:shadow-orange-500/40 transition-all">
            <div className="w-full h-full bg-[#0B1F3A] rounded-[11px] flex items-center justify-center">
              <Truck className="w-6 h-6 text-[#FF7A00] group-hover:scale-110 transition-transform" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold tracking-tight text-white font-sans">
                Share <span className="text-[#FF7A00]">Truck</span>
              </span>
              <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-orange-500/10 text-[#FF7A00] border border-orange-500/20">
                AI Logistics
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-medium tracking-wide">
              INDIA'S SHARED FREIGHT NETWORK
            </p>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors relative py-1 group"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#FF7A00] transition-all group-hover:w-full rounded-full" />
            </button>
          ))}
        </nav>

        {/* Desktop Right Utilities & Actions */}
        <div className="hidden lg:flex items-center gap-4">
          
          {/* Role Portal Selector Dropdown */}
          <div className="relative">
            <button
              onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-800 text-xs text-slate-200 border border-slate-700/60 transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#FF7A00]" />
              <span className="font-semibold">{getRoleLabel(activeRole)}</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {roleDropdownOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-[#0B1F3A] border border-slate-700 rounded-xl shadow-2xl py-2 z-50">
                <div className="px-3 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-800">
                  Select User Portal
                </div>
                {(["customer", "business", "driver"] as UserRole[]).map((r) => (
                  <button
                    key={r}
                    onClick={() => {
                      onSelectRole(r);
                      setRoleDropdownOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 text-xs flex items-center justify-between hover:bg-slate-800/80 transition-colors ${
                      activeRole === r ? "text-[#FF7A00] font-bold bg-orange-500/5" : "text-slate-300"
                    }`}
                  >
                    <span>{getRoleLabel(r)}</span>
                    {activeRole === r && <span className="w-1.5 h-1.5 rounded-full bg-[#FF7A00]" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Chat Quick Drawer Button */}
          <button
            onClick={onToggleChat}
            className="p-2 rounded-lg bg-slate-800/60 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/50 transition-colors relative"
            title="Open Driver Chat"
          >
            <MessageSquare className="w-4 h-4" />
          </button>

          {/* Push Notification Bell */}
          <button
            onClick={onToggleNotifs}
            className="p-2 rounded-lg bg-slate-800/60 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/50 transition-colors relative"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadNotifCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#FF7A00] text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
                {unreadNotifCount}
              </span>
            )}
          </button>

          {/* Main CTA "Start Shipping" */}
          <button
            onClick={onOpenBooking}
            className="group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#FF7A00] to-amber-500 text-white font-semibold text-sm shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <span>Start Shipping</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Mobile Hamburger Trigger */}
        <div className="flex lg:hidden items-center gap-3">
          <button
            onClick={onToggleNotifs}
            className="p-2 rounded-lg bg-slate-800 text-slate-300 relative"
          >
            <Bell className="w-5 h-5" />
            {unreadNotifCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#FF7A00] text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                {unreadNotifCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0B1F3A] border-b border-slate-800 px-6 py-6 space-y-4 animate-in slide-in-from-top duration-200">
          <div className="grid grid-cols-2 gap-2 pb-4 border-b border-slate-800">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className="text-left px-3 py-2 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-lg"
              >
                {link.name}
              </button>
            ))}
          </div>

          <div className="space-y-3 pt-2">
            <div className="text-xs font-semibold text-slate-400">Switch Role View</div>
            <div className="grid grid-cols-3 gap-2">
              {(["customer", "business", "driver"] as UserRole[]).map((r) => (
                <button
                  key={r}
                  onClick={() => {
                    onSelectRole(r);
                    setMobileMenuOpen(false);
                  }}
                  className={`px-2 py-2 text-xs rounded-lg border text-center font-semibold transition-all ${
                    activeRole === r
                      ? "bg-[#FF7A00] text-white border-[#FF7A00]"
                      : "bg-slate-800/80 text-slate-300 border-slate-700"
                  }`}
                >
                  {r === "customer" ? "Shipper" : r === "business" ? "Business" : "Driver"}
                </button>
              ))}
            </div>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full py-3 rounded-xl bg-[#FF7A00] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-orange-500/30"
            >
              <span>Start Shipping</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
