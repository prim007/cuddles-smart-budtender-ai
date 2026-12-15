// Blog sponsor bookings. Add one entry per paid booking; the space shows the
// booking whose dates cover today, and falls back to the "Advertise here" card.
export interface Sponsor {
  name: string;
  tagline: string;
  /** Must be an https link to the sponsor's own site. */
  url: string;
  /** Optional logo or banner image (https or a site path). */
  image?: string;
  /** First and last day shown, inclusive, as YYYY-MM-DD. */
  startsOn: string;
  endsOn: string;
}

export const SPONSORS: Sponsor[] = [];

export const SPONSOR_OFFER = {
  price: "R300",
  period: "30 days",
};

const DAY = /^\d{4}-\d{2}-\d{2}$/;

function isValid(s: Sponsor): boolean {
  if (!s.name.trim() || !s.tagline.trim()) return false;
  if (!DAY.test(s.startsOn) || !DAY.test(s.endsOn) || s.startsOn > s.endsOn) return false;
  try {
    return new URL(s.url).protocol === "https:";
  } catch {
    return false;
  }
}

/** The sponsor booked for the given day, or null when the space is free. */
export function activeSponsor(now: Date = new Date(), list: Sponsor[] = SPONSORS): Sponsor | null {
  const today = now.toISOString().slice(0, 10);
  return list.find((s) => isValid(s) && s.startsOn <= today && today <= s.endsOn) ?? null;
}
