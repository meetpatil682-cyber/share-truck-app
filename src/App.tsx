import React, { useState } from "react";
import { UserRole, FreightQuoteResult, ConfirmedBooking, ShipmentDocument, ChatMessage, PushNotification } from "./types";
import { ACTIVE_TRUCKS_TELEMETRY, INITIAL_DOCUMENTS, INITIAL_CHAT_MESSAGES, INITIAL_NOTIFICATIONS } from "./data/mockData";

import { Navbar } from "./components/layout/Navbar";
import { HeroSection } from "./components/hero/HeroSection";
import { BentoGridFeatures } from "./components/sections/BentoGridFeatures";
import { LiveStatistics } from "./components/sections/LiveStatistics";
import { FreightCalculator } from "./components/calculator/FreightCalculator";
import { UberLiveTracking } from "./components/tracking/UberLiveTracking";
import { SustainabilitySection } from "./components/sustainability/SustainabilitySection";
import { RolePortalDashboard } from "./components/portals/RolePortalDashboard";
import { BookingCheckoutModal } from "./components/booking/BookingCheckoutModal";
import { LiveChatDrawer } from "./components/chat/LiveChatDrawer";
import { PushNotificationSystem } from "./components/notifications/PushNotificationSystem";
import { ProductDemoModal } from "./components/demo/ProductDemoModal";
import { Footer } from "./components/layout/Footer";

export default function App() {
  const [activeRole, setActiveRole] = useState<UserRole>("customer");
  
  // Telemetry state
  const [telemetry, setTelemetry] = useState(ACTIVE_TRUCKS_TELEMETRY[0]);

  // Drawer & Modal States
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);

  // App State collections
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_CHAT_MESSAGES);
  const [notifications, setNotifications] = useState<PushNotification[]>(INITIAL_NOTIFICATIONS);
  const [documents, setDocuments] = useState<ShipmentDocument[]>(INITIAL_DOCUMENTS);

  // Default active quote for checkout modal
  const [activeQuote, setActiveQuote] = useState<FreightQuoteResult>({
    pickupCity: "Mumbai",
    destinationCity: "Pune",
    distanceKm: 152,
    traditionalCost: 19420,
    shareTruckCost: 7860,
    savings: 11560,
    savingsPercent: 60,
    fuelSavedLiters: 38,
    co2SavedKg: 42,
    estimatedHours: 3,
    truckType: "32ft Multi-Axle Container",
    goodsType: "General Commercial Cargo",
    weightKg: 2500,
    preferredDate: new Date(Date.now() + 86400000).toISOString().split("T")[0],
  });

  // Confirmed Bookings list
  const [bookings, setBookings] = useState<ConfirmedBooking[]>([
    {
      bookingId: "ST-892419",
      invoiceId: "INV-ST-8924",
      status: "Confirmed",
      quote: {
        pickupCity: "Mumbai",
        destinationCity: "Pune",
        distanceKm: 152,
        traditionalCost: 19420,
        shareTruckCost: 7860,
        savings: 11560,
        savingsPercent: 60,
        fuelSavedLiters: 38,
        co2SavedKg: 42,
        estimatedHours: 3,
        truckType: "32ft Multi-Axle Container",
        goodsType: "General Commercial Cargo",
        weightKg: 2500,
        preferredDate: new Date().toISOString().split("T")[0],
      },
      payment: {
        paymentIntentId: "pi_stripe_892419",
        method: "card",
        amountPaid: 7860,
        timestamp: "2026-07-22 10:12 AM",
      },
      driver: {
        driverName: "Rajesh Kumar",
        driverPhone: "+91 98765 43210",
        truckNumber: "MH12AB1234",
        rating: "4.9 ★",
        photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=250",
        estimatedPickupTime: "30-45 minutes",
      },
      createdAt: new Date().toISOString(),
    },
  ]);

  // Unread Notification Count
  const unreadNotifCount = notifications.filter((n) => !n.read).length;

  // Handlers
  const handleNavigateSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleProceedToBooking = (quote: FreightQuoteResult) => {
    setActiveQuote(quote);
    setIsBookingOpen(true);
  };

  const handleBookingSuccess = (newBooking: ConfirmedBooking) => {
    setBookings((prev) => [newBooking, ...prev]);

    // Push Notification
    const newNotif: PushNotification = {
      id: "notif_" + Date.now(),
      title: `Booking Confirmed #${newBooking.bookingId}`,
      message: `Truck #${newBooking.driver.truckNumber} assigned for ${newBooking.quote.pickupCity} → ${newBooking.quote.destinationCity}`,
      type: "success",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      read: false,
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const handleSendMessage = (text: string) => {
    const newMsg: ChatMessage = {
      id: "msg_" + Date.now(),
      senderId: activeRole === "driver" ? "driver_01" : "customer_01",
      senderName: activeRole === "driver" ? "Rajesh Kumar (Driver)" : "Shipper",
      senderRole: activeRole,
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      isRead: true,
    };
    setMessages((prev) => [...prev, newMsg]);
  };

  const handleUploadDocument = (docName: string, docType: ShipmentDocument["type"]) => {
    const newDoc: ShipmentDocument = {
      id: "doc_" + Date.now(),
      name: docName,
      type: docType,
      size: "1.6 MB",
      uploadDate: new Date().toISOString().split("T")[0],
      status: "verified",
      verifiedByAi: true,
    };
    setDocuments((prev) => [newDoc, ...prev]);

    // Push notification
    const newNotif: PushNotification = {
      id: "notif_" + Date.now(),
      title: "Document Uploaded & AI Verified",
      message: `${docName} successfully verified via GSTN network.`,
      type: "info",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      read: false,
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const handleSimulateDelay = () => {
    const delayNotif: PushNotification = {
      id: "notif_delay_" + Date.now(),
      title: "Traffic Alert: +15 Min Delay",
      message: "Heavy expressway congestion near Khandala Ghat. Reaching ETA updated to 3h 35m.",
      type: "warning",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      read: false,
    };

    setTelemetry((prev) => ({
      ...prev,
      trafficStatus: "Heavy Congestion",
      eta: "3h 35m",
    }));

    setNotifications((prev) => [delayNotif, ...prev]);
    setIsNotifOpen(true);
  };

  const handleTriggerTestNotif = (type: "delay" | "delivery") => {
    if (type === "delay") {
      handleSimulateDelay();
    } else {
      const deliveryNotif: PushNotification = {
        id: "notif_deliv_" + Date.now(),
        title: "Shipment Delivered Successfully!",
        message: "Digital POD signed by Chakan Receiving Manager. Invoice available for download.",
        type: "success",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        read: false,
      };
      setNotifications((prev) => [deliveryNotif, ...prev]);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B1F3A] text-slate-100 font-sans selection:bg-[#FF7A00] selection:text-white">
      
      {/* Navigation Header */}
      <Navbar
        activeRole={activeRole}
        onSelectRole={setActiveRole}
        unreadNotifCount={unreadNotifCount}
        onToggleNotifs={() => setIsNotifOpen(!isNotifOpen)}
        onToggleChat={() => setIsChatOpen(!isChatOpen)}
        onOpenBooking={() => setIsBookingOpen(true)}
        onNavigateSection={handleNavigateSection}
      />

      {/* Main Page Layout */}
      <main className="space-y-0">
        
        {/* Full-Screen Hero Section */}
        <HeroSection
          onStartShipping={() => handleNavigateSection("calculator")}
          onWatchDemo={() => setIsDemoOpen(true)}
          heroTruckData={telemetry}
        />

        {/* Premium Bento Grid Features */}
        <BentoGridFeatures />

        {/* Animated Live Network Statistics */}
        <LiveStatistics />

        {/* Interactive Freight Cost Calculator */}
        <FreightCalculator onProceedToBooking={handleProceedToBooking} />

        {/* Uber-Style Live Telemetry Tracking */}
        <UberLiveTracking
          telemetry={telemetry}
          onOpenChat={() => setIsChatOpen(true)}
          onSimulateDelay={handleSimulateDelay}
        />

        {/* Role-Based User Portals (Customer / Business / Driver) */}
        <RolePortalDashboard
          activeRole={activeRole}
          onSelectRole={setActiveRole}
          bookings={bookings}
          documents={documents}
          onUploadDocument={handleUploadDocument}
          onOpenChat={() => setIsChatOpen(true)}
          onOpenBooking={() => setIsBookingOpen(true)}
        />

        {/* Sustainability Section */}
        <SustainabilitySection />

      </main>

      {/* Footer */}
      <Footer onNavigateSection={handleNavigateSection} />

      {/* Live Chat Drawer */}
      <LiveChatDrawer
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        messages={messages}
        onSendMessage={handleSendMessage}
        activeRole={activeRole}
      />

      {/* Push Notification System Drawer */}
      <PushNotificationSystem
        isOpen={isNotifOpen}
        onClose={() => setIsNotifOpen(false)}
        notifications={notifications}
        onMarkAllRead={() => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))}
        onClearAll={() => setNotifications([])}
        onTriggerTestNotif={handleTriggerTestNotif}
      />

      {/* Booking Checkout Modal */}
      <BookingCheckoutModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        initialQuote={activeQuote}
        onBookingSuccess={handleBookingSuccess}
      />

      {/* Product Demo Modal */}
      <ProductDemoModal
        isOpen={isDemoOpen}
        onClose={() => setIsDemoOpen(false)}
        onStartShipping={() => setIsBookingOpen(true)}
      />

    </div>
  );
}
