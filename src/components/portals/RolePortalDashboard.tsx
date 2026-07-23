import React, { useState } from "react";
import { UserRole, ConfirmedBooking, ShipmentDocument } from "../../types";
import { User, Building2, Truck, FileText, Download, ShieldCheck, Upload, CreditCard, Plus, ArrowUpRight, CheckCircle2, MessageSquare, Phone } from "lucide-react";

interface RolePortalDashboardProps {
  activeRole: UserRole;
  onSelectRole: (role: UserRole) => void;
  bookings: ConfirmedBooking[];
  documents: ShipmentDocument[];
  onUploadDocument: (docName: string, docType: ShipmentDocument["type"]) => void;
  onOpenChat: () => void;
  onOpenBooking: () => void;
}

export const RolePortalDashboard: React.FC<RolePortalDashboardProps> = ({
  activeRole,
  onSelectRole,
  bookings,
  documents,
  onUploadDocument,
  onOpenChat,
  onOpenBooking,
}) => {
  const [docNameInput, setDocNameInput] = useState("");
  const [docTypeInput, setDocTypeInput] = useState<ShipmentDocument["type"]>("eway");

  const handleDocumentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docNameInput.trim()) return;
    onUploadDocument(docNameInput, docTypeInput);
    setDocNameInput("");
  };

  return (
    <section id="portals" className="py-24 bg-[#0B1F3A] relative overflow-hidden border-t border-slate-800">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Portal Switching Tab Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-[#FF7A00] text-xs font-bold uppercase tracking-wider mb-2">
              Role-Based SaaS Management
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-sans">
              Integrated User Portals
            </h2>
          </div>

          {/* Role Pills */}
          <div className="p-1.5 rounded-2xl bg-slate-900 border border-slate-800 flex items-center gap-1">
            <button
              onClick={() => onSelectRole("customer")}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                activeRole === "customer"
                  ? "bg-[#FF7A00] text-white shadow-lg shadow-orange-500/30"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <User className="w-4 h-4" />
              <span>Shipper / Customer</span>
            </button>

            <button
              onClick={() => onSelectRole("business")}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                activeRole === "business"
                  ? "bg-[#FF7A00] text-white shadow-lg shadow-orange-500/30"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>Business Enterprise</span>
            </button>

            <button
              onClick={() => onSelectRole("driver")}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                activeRole === "driver"
                  ? "bg-[#FF7A00] text-white shadow-lg shadow-orange-500/30"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Truck className="w-4 h-4" />
              <span>Driver Fleet Partner</span>
            </button>
          </div>
        </div>

        {/* PORTAL VIEW 1: SHIPPER / CUSTOMER PORTAL */}
        {activeRole === "customer" && (
          <div className="space-y-8 animate-in fade-in duration-300">
            
            {/* Quick Actions Header Bar */}
            <div className="p-6 rounded-3xl bg-[#0F284B]/90 border border-slate-700 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-white">Welcome back, Acme Logistics</h3>
                <p className="text-xs text-slate-300">3 Active Freight Shipments • ₹34,200 Total Savings</p>
              </div>

              <button
                onClick={onOpenBooking}
                className="px-5 py-2.5 rounded-xl bg-[#FF7A00] text-white text-xs font-bold flex items-center gap-2 shadow-lg shadow-orange-500/20"
              >
                <Plus className="w-4 h-4" />
                <span>Book New Shipment</span>
              </button>
            </div>

            {/* Active Bookings Table */}
            <div className="rounded-3xl bg-[#0F284B]/90 border border-slate-700 p-6 space-y-4">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                My Confirmed Shipments & Invoices
              </h4>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-slate-900/80 text-slate-400 uppercase font-mono border-b border-slate-800">
                    <tr>
                      <th className="p-3">Booking ID</th>
                      <th className="p-3">Route</th>
                      <th className="p-3">Truck & Driver</th>
                      <th className="p-3">Amount Paid</th>
                      <th className="p-3">Status</th>
                      <th className="p-3 text-right">Invoice</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {bookings.map((b) => (
                      <tr key={b.bookingId} className="hover:bg-slate-800/40">
                        <td className="p-3 font-mono font-bold text-white">{b.bookingId}</td>
                        <td className="p-3 font-semibold text-slate-200">
                          {b.quote.pickupCity} → {b.quote.destinationCity}
                        </td>
                        <td className="p-3">
                          <div className="font-bold text-white">{b.driver.driverName}</div>
                          <div className="text-[10px] text-orange-400">{b.driver.truckNumber}</div>
                        </td>
                        <td className="p-3 font-mono font-bold text-emerald-400">
                          ₹{b.payment.amountPaid.toLocaleString("en-IN")}
                        </td>
                        <td className="p-3">
                          <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/30">
                            {b.status}
                          </span>
                        </td>
                        <td className="p-3 text-right">
                          <button
                            onClick={() => window.print()}
                            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white"
                          >
                            <Download className="w-4 h-4 text-[#FF7A00]" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* PORTAL VIEW 2: BUSINESS ENTERPRISE PORTAL */}
        {activeRole === "business" && (
          <div className="space-y-8 animate-in fade-in duration-300">
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div className="p-6 rounded-3xl bg-[#0F284B]/90 border border-slate-700 space-y-2">
                <div className="text-xs text-slate-400 font-bold">Enterprise Line of Credit</div>
                <div className="text-3xl font-extrabold text-white font-sans">₹15.0 Lakhs</div>
                <div className="text-xs text-emerald-400">₹8.4 Lakhs Available</div>
              </div>

              <div className="p-6 rounded-3xl bg-[#0F284B]/90 border border-slate-700 space-y-2">
                <div className="text-xs text-slate-400 font-bold">Monthly Freight Volume</div>
                <div className="text-3xl font-extrabold text-white font-sans">148.2 Tons</div>
                <div className="text-xs text-orange-400">↑ 24% vs Last Month</div>
              </div>

              <div className="p-6 rounded-3xl bg-[#0F284B]/90 border border-slate-700 space-y-2">
                <div className="text-xs text-slate-400 font-bold">ESG Carbon Offset Audit</div>
                <div className="text-3xl font-extrabold text-teal-300 font-sans">18.4 Tons CO₂</div>
                <div className="text-xs text-teal-400">Certified for FY2026 Audit</div>
              </div>

            </div>

            {/* Bulk Freight Manifest Upload Module */}
            <div className="p-8 rounded-3xl bg-[#0F284B]/90 border border-slate-700 space-y-4">
              <h4 className="text-base font-bold text-white flex items-center gap-2">
                <Upload className="w-5 h-5 text-[#FF7A00]" />
                Bulk CSV / ERP Freight Manifest Ingestion
              </h4>
              <p className="text-xs text-slate-300">
                Upload SAP / Tally CSV files with 50+ destination orders to trigger automated return truck matching across India.
              </p>

              <div className="p-8 border-2 border-dashed border-slate-700 hover:border-[#FF7A00] rounded-2xl bg-slate-900/60 text-center space-y-2 transition-colors cursor-pointer">
                <Upload className="w-8 h-8 text-[#FF7A00] mx-auto" />
                <div className="text-sm font-bold text-white">Drag & Drop Bulk Manifest CSV or Excel</div>
                <div className="text-xs text-slate-400">Supports .csv, .xlsx, .json (Up to 25 MB)</div>
              </div>
            </div>

          </div>
        )}

        {/* PORTAL VIEW 3: DRIVER FLEET PORTAL */}
        {activeRole === "driver" && (
          <div className="space-y-8 animate-in fade-in duration-300">
            
            {/* Driver Assigned Load Card */}
            <div className="p-6 rounded-3xl bg-[#0F284B]/90 border border-slate-700 space-y-6">
              <div className="flex justify-between items-center pb-4 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400">
                    <Truck className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-400">ACTIVE ASSIGNED LOAD #ST-89241</div>
                    <div className="text-lg font-bold text-white">Mumbai JNPT → Pune Chakan</div>
                  </div>
                </div>

                <div className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold">
                  On Route (64 km/h)
                </div>
              </div>

              {/* Document Camera Upload Section */}
              <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4">
                <h5 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Upload Proof of Delivery (POD) & E-Way Bills
                </h5>

                <form onSubmit={handleDocumentSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    value={docNameInput}
                    onChange={(e) => setDocNameInput(e.target.value)}
                    placeholder="Document Name (e.g. POD_Chakan.pdf)"
                    className="bg-slate-800 border border-slate-700 text-white text-xs rounded-xl px-4 py-2.5 outline-none"
                  />

                  <select
                    value={docTypeInput}
                    onChange={(e) => setDocTypeInput(e.target.value as ShipmentDocument["type"])}
                    className="bg-slate-800 border border-slate-700 text-white text-xs rounded-xl px-4 py-2.5 outline-none"
                  >
                    <option value="pod">Proof of Delivery (POD)</option>
                    <option value="eway">E-Way Bill</option>
                    <option value="rc">Vehicle RC</option>
                    <option value="license">Driver License</option>
                    <option value="cargo_photo">Cargo Photo</option>
                  </select>

                  <button
                    type="submit"
                    className="py-2.5 rounded-xl bg-[#FF7A00] hover:bg-orange-600 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md cursor-pointer"
                  >
                    <Upload className="w-4 h-4" />
                    <span>Upload Document</span>
                  </button>
                </form>

                {/* Document List */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                  {documents.map((doc) => (
                    <div key={doc.id} className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/80 flex items-center justify-between text-xs">
                      <div>
                        <div className="font-bold text-white">{doc.name}</div>
                        <div className="text-[10px] text-emerald-400">AI Verified • {doc.size}</div>
                      </div>
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={onOpenChat}
                  className="flex-1 py-3 rounded-xl bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-2 border border-slate-700"
                >
                  <MessageSquare className="w-4 h-4 text-[#FF7A00]" />
                  <span>Open Shipper Chat</span>
                </button>
              </div>

            </div>

          </div>
        )}

      </div>
    </section>
  );
};
