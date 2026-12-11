import {describe, it} from 'node:test';
import assert from 'node:assert/strict';
import {filterBookingsByTitle, formatDate} from '../src/myBookingsUtils.js';

describe('myBookingsUtils', () => {
  const sampleBookings = [
    {id: 1, title: 'Họp nhóm tuần', date: '2026-12-14', startTime: '09:00', endTime: '10:00'},
    {id: 2, title: 'Demo cho khách', date: '2026-12-15', startTime: '14:00', endTime: '15:30'},
    {id: 3, title: 'Review Sprint 05', date: '2026-12-16', startTime: '10:00', endTime: '11:00'},
  ];

  it('formats ISO date as Thứ ..., DD/MM', () => {
    assert.equal(formatDate('2026-12-14'), 'Thứ Hai, 14/12');
  });

  it('returns all bookings when search query is empty or whitespace', () => {
    assert.deepEqual(filterBookingsByTitle(sampleBookings, ''), sampleBookings);
    assert.deepEqual(filterBookingsByTitle(sampleBookings, '   '), sampleBookings);
    assert.deepEqual(filterBookingsByTitle(sampleBookings, null), sampleBookings);
  });

  it('filters bookings by title case-insensitively', () => {
    assert.deepEqual(
      filterBookingsByTitle(sampleBookings, 'demo').map((b) => b.id),
      [2],
    );
    assert.deepEqual(
      filterBookingsByTitle(sampleBookings, 'DEMO').map((b) => b.id),
      [2],
    );
    assert.deepEqual(
      filterBookingsByTitle(sampleBookings, '  hỌp  ').map((b) => b.id),
      [1],
    );
  });

  it('returns empty array when no booking matches query', () => {
    assert.deepEqual(filterBookingsByTitle(sampleBookings, 'không tồn tại'), []);
  });

  it('handles invalid bookings input safely', () => {
    assert.deepEqual(filterBookingsByTitle(null, 'test'), []);
    assert.deepEqual(filterBookingsByTitle([{id: 10}], 'test'), []);
  });
});
