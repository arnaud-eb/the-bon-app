import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatTime(date: Date): string {
  return date.toLocaleTimeString("fr-LU", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Europe/Luxembourg",
  });
}

export const formatDateTime = (date: Date) => {
  return new Intl.DateTimeFormat("fr-LU", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
};

export const formatDate = (date: Date) => {
  return new Intl.DateTimeFormat("fr-LU", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
};
