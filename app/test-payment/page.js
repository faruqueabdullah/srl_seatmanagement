"use client";

import Script from "next/script";
import { useState } from "react";

const TestPayment = () => {
  const [razorpayLoaded, setRazorpayLoaded] = useState(false);


  const getPaymentId = async () => {

    if (!window.Razorpay) {
      console.log("Razorpay is still loading")
      return
    }
    try {

      // 1. Create Razorpay order
      const response = await fetch("/api/payments/create-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: "MZbiqYPhK6guqCHSNTaYlVhE2253",
          seatId: "B-26",
          lockerId: null,

          selectedShifts: ["evening"],

          startDate: "2026-09-15",
          // expiryDate: "2026-09-05",
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to create order");
      }

      console.log("Order response:", data);

      // 2. Razorpay Checkout options
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,

        amount: data.order.amount,

        currency: data.order.currency,

        name: "SRL Library",

        description: "Library Seat Booking",

        order_id: data.order.id,

        handler: async function (response) {
          try {
            const res = await fetch("/api/payments/verify", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify(response),
            });

            const result = await res.json()
            console.log(result)
          } catch (error) {
            console.log(error.message)
          }
        },

        prefill: {
          name: "Test User",
          email: "test@example.com",
          contact: "9876543210",
        },
      };

      // 3. Open Razorpay Checkout
      const razorpay = new window.Razorpay(options);

      razorpay.open();
    } catch (error) {
      console.error("Payment error:", error.message);
    }
  };

  return (
    <div>
      <h1>Razorpay Test</h1>
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        strategy="lazyOnload"
        onLoad={() => setRazorpayLoaded(true)}
      />

      <button
        onClick={getPaymentId}
        disabled={!razorpayLoaded}
        className="border p-2"
      >
        {razorpayLoaded ? "Test Payment" : "Loading Razorpay..."}
      </button>
    </div >
  );
};

export default TestPayment;