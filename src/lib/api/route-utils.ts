import { NextResponse } from "next/server";

// API key for internal requests
const API_KEY = process.env.INTERNAL_API_KEY;

if (!API_KEY) {
  throw new Error("INTERNAL_API_KEY environment variable is not set");
}

// Rate limiting configuration
export const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
export const MAX_REQUESTS_PER_WINDOW = 5;
const requestCounts = new Map<string, { count: number; timestamp: number }>();

export async function validateApiRequest(request: Request) {
  // Verify API key
  const authHeader = request.headers.get("authorization");
  if (!authHeader || authHeader !== `Bearer ${API_KEY}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Basic rate limiting
  const ip = request.headers.get("x-forwarded-for") || "unknown";
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;

  const requestData = requestCounts.get(ip) || { count: 0, timestamp: now };
  if (requestData.timestamp < windowStart) {
    requestData.count = 0;
    requestData.timestamp = now;
  }

  requestData.count++;
  requestCounts.set(ip, requestData);

  if (requestData.count > MAX_REQUESTS_PER_WINDOW) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  return null; // No error, proceed with request
}
