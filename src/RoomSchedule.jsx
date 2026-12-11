import {useEffect, useState} from 'react';
import {
  fetchRoomScheduleData,
  filterAndSortRoomBookings,
  formatDate,
  formatTimeRange,
} from './roomScheduleUtils.js';

export default function RoomSchedule() {
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [selectedRoomId, setSelectedRoomId] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    fetchRoomScheduleData()
      .then(({rooms: loadedRooms, bookings: loadedBookings}) => {
        if (!active) return;
        setRooms(loadedRooms);
        setBookings(loadedBookings);
        if (loadedRooms.length > 0) {
          setSelectedRoomId(String(loadedRooms[0].id));
        }
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message);
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return <p className="status-text">Đang tải lịch theo phòng...</p>;
  }

  if (error) {
    return <p className="error-text">{error}</p>;
  }

  if (rooms.length === 0) {
    return (
      <div className="empty-state">
        <p>Chưa có phòng họp nào.</p>
      </div>
    );
  }

  const roomBookings = filterAndSortRoomBookings(bookings, selectedRoomId);

  return (
    <section aria-label="Lịch theo phòng">
      <div className="schedule-selector">
        <label htmlFor="schedule-room-select">
          Chọn phòng
          <select
            id="schedule-room-select"
            value={selectedRoomId}
            onChange={(event) => setSelectedRoomId(event.target.value)}
          >
            {rooms.map((room) => (
              <option key={room.id} value={String(room.id)}>
                {room.name} ({room.capacity} người)
              </option>
            ))}
          </select>
        </label>
      </div>

      {roomBookings.length === 0 ? (
        <div className="empty-state">
          <p>Phòng này chưa có lịch đặt nào.</p>
        </div>
      ) : (
        <div className="booking-list">
          {roomBookings.map((booking) => (
            <article key={booking.id} className="booking-card">
              <div className="booking-card-main">
                <div className="booking-info">
                  <h2 className="booking-title">{booking.title}</h2>
                  <p className="booking-room">Người đặt: {booking.owner}</p>
                  <p className="booking-time">
                    {formatDate(booking.date)} · {formatTimeRange(booking.startTime, booking.endTime)}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
