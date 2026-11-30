export const DEFAULT_CLINIC_MAP_EMBED_URL =
  'https://maps.google.com/maps?q=Dr%20Aditi%27s%20Dental%20%26%20Maxillofacial%20Clinic%2C%202%2F457%2C%20Vivek%20Khand%202%2C%20Gomti%20Nagar%2C%20Lucknow%2C%20Uttar%20Pradesh%20226010&t=&z=16&ie=UTF8&iwloc=&output=embed';

export function buildMapEmbedFromQuery(query) {
  const q = encodeURIComponent(
    query ||
      "Dr Aditi's Dental & Maxillofacial Clinic, 2/457, Vivek Khand 2, Gomti Nagar, Lucknow, Uttar Pradesh 226010"
  );
  return `https://maps.google.com/maps?q=${q}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
}

/**
 * Normalizes a map embed URL:
 * - Extracts `src="..."` if an admin pastes a full <iframe> snippet
 * - Replaces the known broken legacy `pb=...0x399be2c02c63eb37...` URL with a valid Google Maps embed URL
 */
export function resolveSafeMapEmbedUrl(rawUrl, address) {
  if (!rawUrl || !String(rawUrl).trim()) {
    return buildMapEmbedFromQuery(
      address
        ? `Dr Aditi's Dental & Maxillofacial Clinic, ${address}`
        : undefined
    );
  }

  let cleaned = String(rawUrl).trim();

  // If user pasted full <iframe ... src="..."> HTML, extract src
  const iframeMatch = cleaned.match(/src=["']([^"']+)["']/i);
  if (iframeMatch && iframeMatch[1]) {
    cleaned = iframeMatch[1];
  }

  // Fix known broken legacy pb parameter
  if (cleaned.includes('0x399be2c02c63eb37:0xe5a1768fb3a8d116')) {
    return buildMapEmbedFromQuery(
      address
        ? `Dr Aditi's Dental & Maxillofacial Clinic, ${address}`
        : undefined
    );
  }

  return cleaned;
}
