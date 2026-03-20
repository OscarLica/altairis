export interface Hotel {
  id: number;
  name: string;
  country: string;
  city: string;
}

export interface RoomType {
  id: number;
  hotelId: number;
  name: string;
  capacity: number;
}

export interface Availability {
  id: number;
  roomTypeId: number;
  date: string;
  availableRooms: number;
}

export interface Reservation {
  id: number;
  roomTypeId: number;
  guestName: string;
  checkIn: string;
  checkOut: string;
  hotelName?: string;
  roomTypeName?: string;
}

export interface CreateHotelDto {
  id?: number;
  name: string;
  country: string;
  city: string;
}

export interface CreateRoomTypeDto {
  hotelId: number;
  name: string;
  capacity: number;
}

export interface CreateAvailabilityDto {
  roomTypeId: number;
  startDate: string;
  endDate: string;
  availableRooms: number;
}

export interface CreateReservationDto {
  roomTypeId: number;
  guestName: string;
  checkIn: string;
  checkOut: string;
}

export interface DashboardMetrics {
  totalHotels: number;
  todayReservations: number;
  occupancyRate: number;
  totalAvailability: number;
}

export interface OccupancyData {
  date: string;
  occupancy: number;
}

export interface ReservationStatusData {
  status: string;
  count: number;
  fill: string;
}

export interface Response {
  success: boolean;
  message: string;
}
