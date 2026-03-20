"use client";

import useSWR from "swr";
import {
  hotelsApi,
  roomTypesApi,
  availabilityApi,
  reservationsApi,
} from "@/lib/api";
import type { Hotel, RoomType, Availability, Reservation } from "@/types";

/** listado de Hoteles */
export function useHotels() {
  const { data, error, isLoading, mutate } = useSWR<Hotel[]>("/hotels", () =>
    hotelsApi.getAll(),
  );

  return {
    hotels: data ?? [],
    isLoading,
    isError: error,
    mutate,
  };
}

/** tipo habitaciones por Hotel */
export function useRoomTypesByHotel(hotelId: number | null) {
  const { data, error, isLoading, mutate } = useSWR<RoomType[]>(
    hotelId ? `/room-types/by-hotel/${hotelId}` : null,
    () => (hotelId ? roomTypesApi.getByHotel(hotelId) : Promise.resolve([])),
  );

  return {
    roomTypes: data ?? [],
    isLoading,
    isError: error,
    mutate,
  };
}

/** todos los tipo de habitaciones */
export function useAllRoomTypes(hotels: Hotel[]) {
  const { data, error, isLoading, mutate } = useSWR<RoomType[]>(
    hotels.length > 0
      ? ["/room-types/all", hotels.map((h) => h.id).join(",")]
      : null,
    async () => {
      const promises = hotels.map((hotel) => roomTypesApi.getByHotel(hotel.id));
      const results = await Promise.all(promises);
      return results.flat();
    },
  );

  return {
    roomTypes: data ?? [],
    isLoading,
    isError: error,
    mutate,
  };
}

/** disponibilidad por tipo habitacion */
export function useAvailabilityByRoomType(roomTypeId: number | null) {
  const { data, error, isLoading, mutate } = useSWR<Availability[]>(
    roomTypeId ? `/availability/${roomTypeId}` : null,
    () =>
      roomTypeId
        ? availabilityApi.getByRoomType(roomTypeId)
        : Promise.resolve([]),
  );

  return {
    availability: data ?? [],
    isLoading,
    isError: error,
    mutate,
  };
}

/** todos las disponibilidades */
export function useAllAvailability(roomTypes: RoomType[]) {
  const { data, error, isLoading, mutate } = useSWR<Availability[]>(
    roomTypes.length > 0
      ? ["/availability/all", roomTypes.map((rt) => rt.id).join(",")]
      : null,
    async () => {
      const promises = roomTypes.map((rt) =>
        availabilityApi.getByRoomType(rt.id),
      );
      const results = await Promise.all(promises);
      return results.flat();
    },
  );

  return {
    availability: data ?? [],
    isLoading,
    isError: error,
    mutate,
  };
}

/** listado de reservas */
export function useReservations() {
  const { data, error, isLoading, mutate } = useSWR<Reservation[]>(
    "/reservations",
    () => reservationsApi.getAll(),
  );

  return {
    reservations: data ?? [],
    isLoading,
    isError: error,
    mutate,
  };
}
