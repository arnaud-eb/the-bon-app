/**
 * URL utility functions for building application URLs
 * These functions ensure consistent URL generation across the entire application
 * with automatic fallback to production URL for reliability
 */

/**
 * Get the application base URL with fallback to production URL
 * This ensures the application continues to work even if NEXT_PUBLIC_APP_URL is not configured
 */
export function getAppBaseUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_APP_URL?.trim();
  return envUrl || "https://www.thebond.lu";
}

/**
 * Build a complete URL from the base URL and path
 * Handles path normalization (ensures leading slash)
 */
export function buildAppUrl(path: string): string {
  const baseUrl = getAppBaseUrl();
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${baseUrl}${cleanPath}`;
}
