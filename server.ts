import express, { Request, Response } from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "10mb" }));

  // API Routes
  app.get("/api/health", (_req: Request, res: Response) => {
    res.json({ status: "ok", app: "Share Truck API", timestamp: new Date().toISOString() });
  });

  // Calculate freight quote endpoint
  app.post("/api/calculate-quote", (req: Request, res: Response) => {
    const { pickupCity, destinationCity, weightKg, goodsType, truckType } = req.body;
    
    // Simple baseline distance estimator or mock
    const distanceKm = Math.min(Math.max(Math.floor(weightKg * 0.8) + 220, 150), 2200);
    const baseRatePerKm = 38;
    const traditionalCost = Math.round(distanceKm * baseRatePerKm * (weightKg > 1000 ? (weightKg / 1000) * 0.4 : 1));
    const shareTruckDiscount = 0.62; // 62% savings
    const shareTruckCost = Math.round(traditionalCost * (1 - shareTruckDiscount));
    const savings = traditionalCost - shareTruckCost;
    const fuelSavedLiters = Math.round(distanceKm * 0.18);
    const co2SavedKg = Math.round(fuelSavedLiters * 2.68);
    const estimatedHours = Math.round(distanceKm / 55 + 2);

    res.json({
      pickupCity: pickupCity || "Mumbai",
      destinationCity: destinationCity || "Pune",
      distanceKm,
      traditionalCost,
      shareTruckCost,
      savings,
      fuelSavedLiters,
      co2SavedKg,
      estimatedHours,
      truckType: truckType || "32ft Container",
      goodsType: goodsType || "General Cargo",
    });
  });

  // Stripe Payment Intent simulation endpoint
  app.post("/api/create-payment-intent", (req: Request, res: Response) => {
    const { amount, currency = "INR", bookingDetails } = req.body;
    
    // Generate mock Stripe payment intent ID
    const paymentIntentId = "pi_share_truck_" + Math.random().toString(36).substring(2, 11);
    const clientSecret = `${paymentIntentId}_secret_${Math.random().toString(36).substring(2, 9)}`;

    res.json({
      id: paymentIntentId,
      clientSecret,
      amount: amount || 7860,
      currency,
      status: "requires_payment_method",
      bookingDetails,
      created: Math.floor(Date.now() / 1000),
    });
  });

  // Stripe Payment confirmation simulation
  app.post("/api/confirm-payment", (req: Request, res: Response) => {
    const { paymentIntentId, paymentMethod, cardLast4 } = req.body;

    const bookingId = "ST-" + Math.floor(100000 + Math.random() * 900000);
    const invoiceId = "INV-ST-" + Math.floor(1000 + Math.random() * 9000);

    res.json({
      success: true,
      bookingId,
      invoiceId,
      status: "succeeded",
      paymentIntentId: paymentIntentId || "pi_share_truck_mock",
      paymentMethod: paymentMethod || "card",
      cardLast4: cardLast4 || "4242",
      amountPaid: req.body.amount || 7860,
      timestamp: new Date().toISOString(),
      truckAssigned: {
        truckNumber: "MH12AB1234",
        driverName: "Rajesh Kumar",
        driverPhone: "+91 98765 43210",
        rating: "4.9 ★",
        estimatedArrivalPickup: "45 minutes",
      }
    });
  });

  // Live telemetry status
  app.get("/api/tracking/live", (_req: Request, res: Response) => {
    res.json({
      truckId: "MH12AB1234",
      driverName: "Rajesh Kumar",
      phone: "+91 98765 43210",
      rating: 4.9,
      route: "Mumbai → Pune",
      origin: "JNPT Port, Navi Mumbai",
      destination: "Chakan Industrial Zone, Pune",
      speedKm: 64,
      trafficStatus: "Moderate",
      eta: "2h 14m",
      etaTimestamp: new Date(Date.now() + 2 * 3600000 + 14 * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      progressPercent: 58,
      savingsAmount: 11580,
      co2SavedKg: 42,
      driverStatus: "On Route",
      currentLocationName: "Mumbai-Pune Expressway, Km 48 (Toll Cleared)",
      lat: 18.7512,
      lng: 73.4011,
    });
  });

  // Document management endpoint
  app.post("/api/documents/upload", (req: Request, res: Response) => {
    const { name, type } = req.body;
    res.json({
      id: "doc_" + Math.random().toString(36).substring(2, 9),
      name: name || "E-Way_Bill_3920.pdf",
      type: type || "e-way-bill",
      status: "verified",
      verificationNote: "AI Verified via Goods and Services Tax Network",
      uploadedAt: new Date().toISOString(),
      fileSize: "1.4 MB",
    });
  });

  // Vite or static serving
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Share Truck Express Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
