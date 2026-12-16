import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: string, listingType: string): string {
  const numPrice = parseFloat(price);
  
  if (listingType === "rent") {
    return `KSH ${numPrice.toLocaleString()}/mo`;
  } else {
    return `KSH ${numPrice.toLocaleString()}`;
  }
}

export function formatBedrooms(bedrooms: number | null): string {
  if (bedrooms === null || bedrooms === 0) {
    return "Studio";
  }
  return bedrooms.toString();
}

export function formatBathrooms(bathrooms: string | null): string {
  if (!bathrooms) return "0";
  const num = parseFloat(bathrooms);
  return num % 1 === 0 ? num.toString() : num.toString();
}

export function getPropertyTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    apartment: "Apartment",
    house: "House",
    condo: "Condo",
    commercial: "Commercial",
  };
  return labels[type] || type;
}

export function getListingTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    sale: "For Sale",
    rent: "For Rent",
  };
  return labels[type] || type;
}

export function getPriceRange(priceStr: string): string {
  const price = parseFloat(priceStr);
  
  if (price < 500000) return "$0 - $500k";
  if (price < 1000000) return "$500k - $1M";
  if (price < 2000000) return "$1M - $2M";
  return "$2M+";
}
