import "server-only";

import Stripe from "stripe";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error("STRIPE_SECRET_KEY is not defined in environment variables");
}

// Initialize Stripe with API version and app info for better debugging
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2025-06-30.basil",
  appInfo: {
    name: "The Bond App",
    version: "1.0.0",
  },
});

// Stripe configuration constants
export const STRIPE_CONFIG = {
  currency: "eur", // Luxembourg uses Euro
  locale: "en", // Default locale, can be made dynamic later
  // Add any other configuration constants here
} as const;

// Type for Stripe webhook events we handle
export type StripeWebhookEvent = 
  | "checkout.session.completed"
  | "checkout.session.expired"
  | "payment_intent.succeeded"
  | "payment_intent.payment_failed";