export const shadow = "0 8px 30px rgba(255, 84, 152, 0.4)";
export const primary = "#FF0066";
export const green = "#7ADAA5";
export const dark = "#31363F";

export const WHATSAPP_NUMBER = "919949339333"; // Primary contact Shafi from Bawazeer Mobile Point business card
export const RUPEE_CONVERSION_RATE = 80; // Exchange rate to convert USD to INR

export const formatPrice = (priceInUsd) => {
  if (priceInUsd == null || isNaN(priceInUsd)) return "₹0.00";
  return `₹${(priceInUsd * RUPEE_CONVERSION_RATE).toFixed(2)}`;
};

