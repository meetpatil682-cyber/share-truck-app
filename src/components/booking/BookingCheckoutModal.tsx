import React, { useState } from "react";
import { X, ArrowRight, ShieldCheck, CreditCard, Wallet, Landmark, Check, Download, Truck, Calendar, MapPin, Scale, Clock, Sparkles, FileText, Phone, Star } from "lucide-react";
import confetti from "canvas-confetti";
import { FreightQuoteResult, ConfirmedBooking, PaymentDetails } from "../../types";

interface BookingCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialQuote: FreightQuoteResult;
  onBookingSuccess: (booking: ConfirmedBooking) => void;
}

export const BookingCheckoutModal: React.FC<BookingCheckoutModalProps> = ({
  isOpen,
  onClose,
  initialQuote,
  onBookingSuccess,
}) => {
  const [step, setStep] = useState<"quote" | "payment" | "confirmation">("quote");
  const [paymentMethod, setPaymentMethod] = useState<"card" | "upi" | "netbanking">("card");

  // Mock Card State
  const [cardNumber, setCardNumber] = useState("4242 •••• •••• 4242");
  const [cardExp, setCardExp] = useState("12/28");
  const [cardCvc, setCardCvc] = useState("888");
  const [upiId, setUpiId] = useState("user@okaxis");
  const [bankName, setBankName] = useState("HDFC Bank");

  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<ConfirmedBooking | null>(null);

  if (!isOpen) return null;

  const handlePayNow = async () => {
    setIsProcessing(true);

    // Call Express payment intent simulation or fallback
    try {
      const response = await fetch("/api/confirm-payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: initialQuote.shareTruckCost,
          paymentMethod,
          cardLast4: cardNumber.slice(-4) || "4242",
        }),
      });

      const data = await response.json();

      const booking: ConfirmedBooking = {
        bookingId: data.bookingId || "ST-" + Math.floor(100000 + Math.random() * 900000),
        invoiceId: data.invoiceId || "INV-ST-" + Math.floor(1000 + Math.random() * 9000),
        status: "Confirmed",
        quote: initialQuote,
        payment: {
          paymentIntentId: data.paymentIntentId || "pi_mock_12345",
          method: paymentMethod,
          amountPaid: initialQuote.shareTruckCost,
          timestamp: new Date().toLocaleString(),
        },
        driver: {
          driverName: data.truckAssigned?.driverName || "Rajesh Kumar",
          driverPhone: data.truckAssigned?.driverPhone || "+91 98765 43210",
          truckNumber: data.truckAssigned?.truckNumber || "MH12AB1234",
          rating: "4.9 ★",
          photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=250",
          estimatedPickupTime: "30-45 minutes",
        },
        createdAt: new Date().toISOString(),
      };

      setConfirmedBooking(booking);
      setIsProcessing(false);
      setStep("confirmation");
      onBookingSuccess(booking);

      // Trigger Confetti Celebratory Burst
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch (err) {
      console.error(err);
      setIsProcessing(false);
    }
  };

  const handleDownloadInvoice = () => {
    if (!confirmedBooking) return;
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      
      <div className="relative w-full max-w-3xl bg-[#0B1F3A] border border-slate-700 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="px-6 py-5 bg-[#08182D] border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-orange-500/10 border border-orange-500/20 text-[#FF7A00]">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white font-sans">
                {step === "quote" && "Review Freight Quote"}
                {step === "payment" && "Stripe Secure Payment Checkout"}
                {step === "confirmation" && "Booking Confirmation & Invoice"}
              </h3>
              <p className="text-xs text-slate-400">
                {step === "quote" && "Verify payload details & route specifications"}
                {step === "payment" && "Protected by 256-bit Stripe encryption"}
                {step === "confirmation" && "Instant truck allocation & tax invoice"}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body Scroll Area */}
        <div className="p-6 overflow-y-auto space-y-6">
          
          {/* STEP 1: QUOTE SUMMARY */}
          {step === "quote" && (
            <div className="space-y-6">
              
              {/* Route Banner */}
              <div className="p-4 rounded-2xl bg-[#0F284B] border border-slate-700 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-[#FF7A00]" />
                  <div>
                    <div className="text-xs text-slate-400">Origin → Destination</div>
                    <div className="text-base font-bold text-white">
                      {initialQuote.pickupCity} → {initialQuote.destinationCity}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs font-mono text-slate-300">
                  <span>Distance: {initialQuote.distanceKm} km</span>
                  <span>|</span>
                  <span>ETA: ~{initialQuote.estimatedHours} Hours</span>
                </div>
              </div>

              {/* Cargo Specification Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                
                <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="text-slate-400">Payload Weight</div>
                  <div className="font-bold text-white font-mono mt-1">
                    {initialQuote.weightKg} Kg
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="text-slate-400">Truck Category</div>
                  <div className="font-bold text-white truncate mt-1">
                    {initialQuote.truckType}
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="text-slate-400">Goods Type</div>
                  <div className="font-bold text-white truncate mt-1">
                    {initialQuote.goodsType}
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="text-slate-400">Dispatch Date</div>
                  <div className="font-bold text-amber-400 font-mono mt-1">
                    {initialQuote.preferredDate}
                  </div>
                </div>

              </div>

              {/* Detailed Cost Breakdown Box */}
              <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Price & Tax Breakdown
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between text-slate-300">
                    <span>Base Highway Freight Charge</span>
                    <span className="font-mono">₹{(initialQuote.shareTruckCost * 0.85).toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between text-emerald-400 font-semibold">
                    <span>AI Space Sharing Efficiency Discount</span>
                    <span className="font-mono">-₹{initialQuote.savings.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Goods & Services Tax (GST 18%)</span>
                    <span className="font-mono">₹{(initialQuote.shareTruckCost * 0.15).toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>In-Transit Marine Cargo Insurance</span>
                    <span className="font-mono text-emerald-400">INCLUDED FREE</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800 flex justify-between items-center text-sm font-bold">
                  <span className="text-white">Total Amount Payable</span>
                  <span className="text-2xl font-extrabold text-[#FF7A00] font-sans">
                    ₹{initialQuote.shareTruckCost.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              <button
                onClick={() => setStep("payment")}
                className="w-full py-4 rounded-xl bg-[#FF7A00] hover:bg-orange-600 text-white font-bold text-base shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Continue to Secure Payment</span>
                <ArrowRight className="w-5 h-5" />
              </button>

            </div>
          )}

          {/* STEP 2: STRIPE PAYMENT CHECKOUT */}
          {step === "payment" && (
            <div className="space-y-6">
              
              {/* Payment Method Selector */}
              <div className="grid grid-cols-3 gap-3">
                <button
                  onClick={() => setPaymentMethod("card")}
                  className={`p-4 rounded-2xl border flex flex-col items-center gap-2 transition-all ${
                    paymentMethod === "card"
                      ? "bg-[#FF7A00]/10 border-[#FF7A00] text-white"
                      : "bg-slate-900/60 border-slate-800 text-slate-400"
                  }`}
                >
                  <CreditCard className="w-6 h-6 text-[#FF7A00]" />
                  <span className="text-xs font-bold">Stripe Card</span>
                </button>

                <button
                  onClick={() => setPaymentMethod("upi")}
                  className={`p-4 rounded-2xl border flex flex-col items-center gap-2 transition-all ${
                    paymentMethod === "upi"
                      ? "bg-[#FF7A00]/10 border-[#FF7A00] text-white"
                      : "bg-slate-900/60 border-slate-800 text-slate-400"
                  }`}
                >
                  <Wallet className="w-6 h-6 text-emerald-400" />
                  <span className="text-xs font-bold">UPI / Wallets</span>
                </button>

                <button
                  onClick={() => setPaymentMethod("netbanking")}
                  className={`p-4 rounded-2xl border flex flex-col items-center gap-2 transition-all ${
                    paymentMethod === "netbanking"
                      ? "bg-[#FF7A00]/10 border-[#FF7A00] text-white"
                      : "bg-slate-900/60 border-slate-800 text-slate-400"
                  }`}
                >
                  <Landmark className="w-6 h-6 text-blue-400" />
                  <span className="text-xs font-bold">Net Banking</span>
                </button>
              </div>

              {/* Card Payment Form */}
              {paymentMethod === "card" && (
                <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4">
                  <div className="flex justify-between items-center text-xs text-slate-400">
                    <span>Card Information</span>
                    <span className="font-mono text-emerald-400">🔒 256-Bit Stripe SSL</span>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-slate-300 mb-1">
                      Card Number
                    </label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 text-white font-mono text-sm rounded-xl px-4 py-3 outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-medium text-slate-300 mb-1">
                        Expiry Date
                      </label>
                      <input
                        type="text"
                        value={cardExp}
                        onChange={(e) => setCardExp(e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 text-white font-mono text-sm rounded-xl px-4 py-3 outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-medium text-slate-300 mb-1">
                        CVC / CVV
                      </label>
                      <input
                        type="password"
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 text-white font-mono text-sm rounded-xl px-4 py-3 outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* UPI Form */}
              {paymentMethod === "upi" && (
                <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4 text-center">
                  <div className="w-32 h-32 mx-auto bg-white p-2 rounded-2xl border flex items-center justify-center">
                    <img
                      src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=sharetruck@icici"
                      alt="UPI QR Code"
                      className="w-full h-full"
                    />
                  </div>
                  <p className="text-xs text-slate-400">
                    Scan with PhonePe, Google Pay, or Paytm to authorize
                  </p>
                </div>
              )}

              {/* Net Banking Form */}
              {paymentMethod === "netbanking" && (
                <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4">
                  <label className="block text-xs font-medium text-slate-300">
                    Select Corporate / Personal Bank
                  </label>
                  <select
                    value={bankName}
                    onChange={(e) => setBankName(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 text-white text-sm rounded-xl px-4 py-3 outline-none"
                  >
                    <option value="HDFC Bank">HDFC Bank</option>
                    <option value="ICICI Bank">ICICI Bank</option>
                    <option value="State Bank of India">State Bank of India (SBI)</option>
                    <option value="Axis Bank">Axis Bank</option>
                    <option value="Kotak Mahindra">Kotak Mahindra Bank</option>
                  </select>
                </div>
              )}

              <button
                onClick={handlePayNow}
                disabled={isProcessing}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-[#FF7A00] to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-base shadow-xl shadow-orange-500/30 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isProcessing ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                    Authorizing Stripe Payment...
                  </span>
                ) : (
                  <span>
                    Pay ₹{initialQuote.shareTruckCost.toLocaleString("en-IN")} & Confirm Booking
                  </span>
                )}
              </button>

            </div>
          )}

          {/* STEP 3: BOOKING CONFIRMATION & INVOICE PREVIEW */}
          {step === "confirmation" && confirmedBooking && (
            <div className="space-y-6">
              
              {/* Success Banner */}
              <div className="p-6 rounded-3xl bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/50 text-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-emerald-500 text-slate-950 font-bold mx-auto flex items-center justify-center text-2xl shadow-lg">
                  ✓
                </div>
                <h3 className="text-xl font-extrabold text-white">Booking Confirmed!</h3>
                <p className="text-xs text-emerald-300">
                  Booking ID: <span className="font-mono font-bold text-white">{confirmedBooking.bookingId}</span> • Truck Assigned
                </p>
              </div>

              {/* Driver & Truck Assigned Info Card */}
              <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Assigned Driver & Vehicle
                </div>

                <div className="flex items-center gap-4">
                  <img
                    src={confirmedBooking.driver.photo}
                    alt={confirmedBooking.driver.driverName}
                    className="w-14 h-14 rounded-xl object-cover border-2 border-[#FF7A00]"
                  />
                  <div>
                    <div className="text-base font-bold text-white">
                      {confirmedBooking.driver.driverName}
                    </div>
                    <div className="text-xs text-slate-400">
                      Truck: <span className="font-mono text-white">{confirmedBooking.driver.truckNumber}</span>
                    </div>
                    <div className="text-xs text-orange-400">
                      Phone: {confirmedBooking.driver.driverPhone}
                    </div>
                  </div>
                </div>
              </div>

              {/* Printable Invoice Summary Box */}
              <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3 font-sans">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-300">Tax Invoice #{confirmedBooking.invoiceId}</span>
                  <span className="text-emerald-400 font-mono font-bold">PAID (Stripe)</span>
                </div>

                <div className="text-xs space-y-1.5 text-slate-300 border-t border-slate-800 pt-3">
                  <div className="flex justify-between">
                    <span>Route</span>
                    <span className="font-bold text-white">
                      {confirmedBooking.quote.pickupCity} → {confirmedBooking.quote.destinationCity}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>CO₂ Saved</span>
                    <span className="font-bold text-teal-300 font-mono">
                      {confirmedBooking.quote.co2SavedKg} kg CO₂
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Amount Paid</span>
                    <span className="font-bold text-white font-mono">
                      ₹{confirmedBooking.payment.amountPaid.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleDownloadInvoice}
                  className="flex-1 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold flex items-center justify-center gap-2 border border-slate-700 cursor-pointer"
                >
                  <Download className="w-4 h-4 text-[#FF7A00]" />
                  <span>Print / Download Tax Invoice</span>
                </button>

                <button
                  onClick={onClose}
                  className="flex-1 py-3 rounded-xl bg-[#FF7A00] hover:bg-orange-600 text-white text-xs font-bold cursor-pointer"
                >
                  Close & View Live Map
                </button>
              </div>

            </div>
          )}

        </div>

      </div>

    </div>
  );
};
