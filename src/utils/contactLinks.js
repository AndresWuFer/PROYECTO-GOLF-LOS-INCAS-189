export function normalizePhone(phone) {
  return (phone || "").replace(/[^\d+]/g, "");
}

export function buildWhatsAppUrl(number, message) {
  const cleanNumber = (number || "").replace(/[^\d]/g, "");
  const text = encodeURIComponent(message || "");
  return `https://wa.me/${cleanNumber}?text=${text}`;
}

export function buildTelUrl(phone) {
  return `tel:${normalizePhone(phone)}`;
}
