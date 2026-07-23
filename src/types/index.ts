export type UserRole = "customer" | "business" | "driver";

export interface CityData {
  id: string;
  name: string;
  state: string;
  pinCodes: string[];
  lat: number;
  lng: number;
  popularHub: string;
}

export interface FreightQuoteRequest {
  pickupCity: string;
  destinationCity: string;
  pickupPin?: string;
  destinationPin?: string;
  weightKg: number;
  goodsType: string;
  truckType: string;
  preferredDate: string;
}

export interface FreightQuoteResult {
  pickupCity: string;
  destinationCity: string;
  distanceKm: number;
  traditionalCost: number;
  shareTruckCost: number;
  savings: number;
  savingsPercent: number;
  fuelSavedLiters: number;
  co2SavedKg: number;
  estimatedHours: number;
  truckType: string;
  goodsType: string;
  weightKg: number;
  preferredDate: string;
}

export interface TruckTelemetry {
  truckId: string;
  truckNumber: string;
  truckType: string;
  capacityTon: number;
  driverName: string;
  driverPhoto: string;
  driverPhone: string;
  driverRating: number;
  totalTrips: number;
  origin: string;
  destination: string;
  routeLabel: string;
  currentLocationName: string;
  lat: number;
  lng: number;
  speedKm: number;
  trafficStatus: "Clear" | "Moderate" | "Heavy Congestion";
  eta: string;
  etaMinutes: number;
  progressPercent: number;
  savingsAmount: number;
  co2SavedKg: number;
  driverStatus: "On Route" | "At Pickup" | "Unloading" | "Scheduled";
  lastUpdated: string;
  waypoints: { name: string; lat: number; lng: number; passed: boolean }[];
}

export interface PaymentDetails {
  paymentMethod: "card" | "upi" | "netbanking" | "corporate_credit";
  cardNumber?: string;
  cardExp?: string;
  cardCvc?: string;
  upiId?: string;
  bankName?: string;
  amount: number;
  currency: string;
}

export interface ConfirmedBooking {
  bookingId: string;
  invoiceId: string;
  status: "Confirmed" | "In Transit" | "Delivered" | "Cancelled";
  quote: FreightQuoteResult;
  payment: {
    paymentIntentId: string;
    method: string;
    amountPaid: number;
    timestamp: string;
    receiptUrl?: string;
  };
  driver: {
    driverName: string;
    driverPhone: string;
    truckNumber: string;
    rating: string;
    photo: string;
    estimatedPickupTime: string;
  };
  createdAt: string;
}

export interface ShipmentDocument {
  id: string;
  name: string;
  type: "rc" | "license" | "eway" | "pod" | "cargo_photo" | "invoice";
  size: string;
  uploadDate: string;
  status: "verified" | "pending" | "rejected";
  verifiedByAi?: boolean;
  fileUrl?: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: "customer" | "driver" | "support";
  text: string;
  timestamp: string;
  attachmentUrl?: string;
  isRead: boolean;
}

export interface PushNotification {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "alert";
  timestamp: string;
  read: boolean;
  actionUrl?: string;
}
