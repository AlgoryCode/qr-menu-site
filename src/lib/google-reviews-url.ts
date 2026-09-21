export function googlePlaceQuery(
  businessName: string,
  address?: string | null,
): string {
  return [businessName.trim(), address?.trim()].filter(Boolean).join(" ");
}

export function googleMapsSearchUrl(
  businessName: string,
  address?: string | null,
): string {
  const query = googlePlaceQuery(businessName, address);
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function googleMapsEmbedUrl(
  businessName: string,
  address?: string | null,
): string {
  const query = googlePlaceQuery(businessName, address);
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&hl=tr&z=15&output=embed`;
}
