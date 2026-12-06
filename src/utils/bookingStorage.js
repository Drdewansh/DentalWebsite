const LAST_BOOKING_STORAGE_KEY = 'aditi_dental_last_booking';

export function saveLastBooking(summary) {
  try {
    sessionStorage.setItem(LAST_BOOKING_STORAGE_KEY, JSON.stringify(summary));
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}

export function readLastBooking() {
  try {
    const raw = sessionStorage.getItem(LAST_BOOKING_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
