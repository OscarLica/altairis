import type {
  Hotel,
  RoomType,
  Availability,
  Reservation,
  CreateHotelDto,
  CreateRoomTypeDto,
  CreateAvailabilityDto,
  CreateReservationDto,
  Response,
} from "@/types";

const API_BASE_URL = "http://localhost:5000";

/**
 *  fetch base de api
 * @param endpoint
 * @param options
 * @returns
 */
async function fetchApi<T>(
  endpoint: string,
  options?: RequestInit,
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }

  const text = await response.text();
  if (!text) return {} as T;

  return JSON.parse(text) as T;
}

/**
 *  api crear hotel
 */
export const hotelsApi = {
  getAll: () => fetchApi<Hotel[]>("/hotels"),

  create: (data: CreateHotelDto) =>
    fetchApi<Hotel>("/hotels", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};

/**
 *  api tipo habitaciones
 */
export const roomTypesApi = {
  getByHotel: (hotelId: number) =>
    fetchApi<RoomType[]>(`/room-types/by-hotel/${hotelId}`),

  create: (data: CreateRoomTypeDto) =>
    fetchApi<RoomType>("/room-types", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};

/**
 * api disponibilidades
 */
export const availabilityApi = {
  getByRoomType: (roomTypeId: number) =>
    fetchApi<Availability[]>(`/availability/${roomTypeId}`),

  create: (data: CreateAvailabilityDto) =>
    fetchApi<Availability>("/availability", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};

/**
 * api de reservas
 */
export const reservationsApi = {
  getAll: () => fetchApi<Response>("/reservations"),

  create: (data: CreateReservationDto) =>
    fetchApi<Response>("/reservations", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};
