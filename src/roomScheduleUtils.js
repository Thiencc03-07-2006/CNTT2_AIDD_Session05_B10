const WEEKDAYS = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];

export function formatDate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  const weekday = WEEKDAYS[date.getDay()];
  const dd = String(day).padStart(2, '0');
  const mm = String(month).padStart(2, '0');
  return `${weekday}, ${dd}/${mm}`;
}

export function formatTimeRange(startTime, endTime) {
  return `${startTime}–${endTime}`;
}

export function filterAndSortRoomBookings(bookings, roomId) {
  if (!Array.isArray(bookings) || roomId === null || roomId === undefined || roomId === '') {
    return [];
  }

  const targetRoomId = String(roomId);

  return bookings
    .filter(
      (booking) =>
        booking &&
        booking.cancelled_at == null &&
        booking.cancelledAt == null &&
        String(booking.roomId) === targetRoomId,
    )
    .sort((a, b) => a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime));
}

export async function fetchRoomScheduleData(fetchImpl = fetch) {
  const [roomsResponse, bookingsResponse] = await Promise.all([
    fetchImpl('/api/rooms'),
    fetchImpl('/api/bookings'),
  ]);

  if (!roomsResponse.ok) {
    throw new Error('Không tải được danh sách phòng');
  }
  if (!bookingsResponse.ok) {
    throw new Error('Không tải được lịch đặt phòng');
  }

  const [rooms, bookings] = await Promise.all([
    roomsResponse.json(),
    bookingsResponse.json(),
  ]);

  return {
    rooms: Array.isArray(rooms) ? rooms : [],
    bookings: Array.isArray(bookings) ? bookings : [],
  };
}
