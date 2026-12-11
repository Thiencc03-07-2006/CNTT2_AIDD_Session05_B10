import {describe, it} from 'node:test';
import assert from 'node:assert/strict';
import {
  fetchRoomScheduleData,
  filterAndSortRoomBookings,
  formatDate,
  formatTimeRange,
} from '../src/roomScheduleUtils.js';

describe('formatDate and formatTimeRange', () => {
  it('formats ISO date as Thứ ..., DD/MM matching MyBookings', () => {
    assert.equal(formatDate('2026-12-14'), 'Thứ Hai, 14/12');
    assert.equal(formatDate('2026-12-20'), 'Chủ Nhật, 20/12');
  });

  it('formats time range as HH:mm–HH:mm', () => {
    assert.equal(formatTimeRange('09:00', '10:30'), '09:00–10:30');
  });
});

describe('filterAndSortRoomBookings', () => {
  const sampleBookings = [
    {
      id: 1,
      roomId: 1,
      roomName: 'Phòng Hoa Hồng',
      owner: 'An',
      title: 'Họp chiều',
      date: '2026-12-16',
      startTime: '14:00',
      endTime: '15:00',
      cancelled_at: null,
    },
    {
      id: 2,
      roomId: 1,
      roomName: 'Phòng Hoa Hồng',
      owner: 'Bình',
      title: 'Họp sáng sớm',
      date: '2026-12-16',
      startTime: '08:30',
      endTime: '09:30',
      cancelled_at: null,
    },
    {
      id: 3,
      roomId: 1,
      roomName: 'Phòng Hoa Hồng',
      owner: 'Chi',
      title: 'Lịch ngày trước',
      date: '2026-12-15',
      startTime: '16:00',
      endTime: '17:00',
    },
    {
      id: 4,
      roomId: 1,
      roomName: 'Phòng Hoa Hồng',
      owner: 'Dũng',
      title: 'Đã hủy (snake_case)',
      date: '2026-12-15',
      startTime: '09:00',
      endTime: '10:00',
      cancelled_at: '2026-12-10T08:00:00.000Z',
    },
    {
      id: 5,
      roomId: 1,
      roomName: 'Phòng Hoa Hồng',
      owner: 'Hà',
      title: 'Đã hủy (camelCase)',
      date: '2026-12-15',
      startTime: '10:00',
      endTime: '11:00',
      cancelledAt: '2026-12-10T09:00:00.000Z',
    },
    {
      id: 6,
      roomId: 2,
      roomName: 'Phòng Hoa Lan',
      owner: 'Minh',
      title: 'Họp phòng khác',
      date: '2026-12-15',
      startTime: '08:00',
      endTime: '09:00',
      cancelled_at: null,
    },
  ];

  it('excludes cancelled bookings and filters by selected roomId', () => {
    const result = filterAndSortRoomBookings(sampleBookings, '1');
    assert.deepEqual(
      result.map((item) => item.id),
      [3, 2, 1],
    );
  });

  it('sorts bookings ascending by date then ascending by startTime', () => {
    const result = filterAndSortRoomBookings(sampleBookings, 1);
    assert.deepEqual(
      result.map((item) => `${item.date} ${item.startTime}`),
      ['2026-12-15 16:00', '2026-12-16 08:30', '2026-12-16 14:00'],
    );
  });

  it('returns empty array when selected room has no active bookings', () => {
    const onlyCancelledForRoom3 = [
      {
        id: 10,
        roomId: 3,
        owner: 'Nam',
        title: 'Họp bị hủy',
        date: '2026-12-16',
        startTime: '09:00',
        endTime: '10:00',
        cancelled_at: '2026-12-11T00:00:00.000Z',
      },
    ];
    assert.deepEqual(filterAndSortRoomBookings(onlyCancelledForRoom3, '3'), []);
    assert.deepEqual(filterAndSortRoomBookings(sampleBookings, '999'), []);
    assert.deepEqual(filterAndSortRoomBookings([], '1'), []);
    assert.deepEqual(filterAndSortRoomBookings(sampleBookings, ''), []);
  });
});

describe('fetchRoomScheduleData', () => {
  it('returns rooms and bookings from /api/rooms and /api/bookings', async () => {
    const mockRooms = [{id: 1, name: 'Phòng A', capacity: 8}];
    const mockBookings = [
      {
        id: 1,
        roomId: 1,
        roomName: 'Phòng A',
        owner: 'Nam',
        title: 'Sprint Review',
        date: '2026-12-16',
        startTime: '09:00',
        endTime: '10:00',
      },
    ];

    const fakeFetch = async (url) => {
      if (url === '/api/rooms') {
        return {ok: true, json: async () => mockRooms};
      }
      if (url === '/api/bookings') {
        return {ok: true, json: async () => mockBookings};
      }
      throw new Error(`Unexpected URL: ${url}`);
    };

    const data = await fetchRoomScheduleData(fakeFetch);
    assert.deepEqual(data, {rooms: mockRooms, bookings: mockBookings});
  });

  it('handles empty rooms and bookings arrays', async () => {
    const fakeFetch = async () => ({ok: true, json: async () => []});
    const data = await fetchRoomScheduleData(fakeFetch);
    assert.deepEqual(data, {rooms: [], bookings: []});
  });

  it('throws clear error when /api/rooms fails', async () => {
    const fakeFetch = async (url) => {
      if (url === '/api/rooms') {
        return {ok: false, status: 500};
      }
      return {ok: true, json: async () => []};
    };

    await assert.rejects(
      () => fetchRoomScheduleData(fakeFetch),
      {message: 'Không tải được danh sách phòng'},
    );
  });

  it('throws clear error when /api/bookings fails', async () => {
    const fakeFetch = async (url) => {
      if (url === '/api/rooms') {
        return {ok: true, json: async () => []};
      }
      return {ok: false, status: 500};
    };

    await assert.rejects(
      () => fetchRoomScheduleData(fakeFetch),
      {message: 'Không tải được lịch đặt phòng'},
    );
  });

  it('propagates network errors', async () => {
    const fakeFetch = async () => {
      throw new Error('Network error');
    };

    await assert.rejects(
      () => fetchRoomScheduleData(fakeFetch),
      {message: 'Network error'},
    );
  });
});
