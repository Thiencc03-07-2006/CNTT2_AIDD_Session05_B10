const WEEKDAYS = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];

/**
 * Formats an ISO date string (YYYY-MM-DD) as "Thứ ..., DD/MM".
 */
export function formatDate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  const weekday = WEEKDAYS[date.getDay()];
  const dd = String(day).padStart(2, '0');
  const mm = String(month).padStart(2, '0');
  return `${weekday}, ${dd}/${mm}`;
}

/**
 * Filters bookings by case-insensitive substring match on title.
 */
export function filterBookingsByTitle(bookings, query) {
  if (!Array.isArray(bookings)) {
    return [];
  }
  const normalized = typeof query === 'string' ? query.trim().toLowerCase() : '';
  if (!normalized) {
    return bookings;
  }
  return bookings.filter((booking) => String(booking?.title ?? '').toLowerCase().includes(normalized));
}
