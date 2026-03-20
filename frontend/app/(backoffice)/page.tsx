"use client";

import { useMemo } from "react";
import { Header } from "@/components/layout/header";
import { MetricCard } from "@/components/dashboard/metric-card";
import { RecentReservations } from "@/components/dashboard/recent-reservations";
import { Spinner } from "@/components/ui/spinner";
import { Building2, CalendarCheck, BedDouble, Users } from "lucide-react";
import {
  useHotels,
  useReservations,
  useAllRoomTypes,
  useAllAvailability,
} from "@/hooks/use-api";

export default function DashboardPage() {
  const { hotels, isLoading: hotelsLoading } = useHotels();
  const { reservations, isLoading: reservationsLoading } = useReservations();
  const { roomTypes, isLoading: roomTypesLoading } = useAllRoomTypes(hotels);
  const { availability, isLoading: availabilityLoading } =
    useAllAvailability(roomTypes);

  const isLoading =
    hotelsLoading ||
    reservationsLoading ||
    roomTypesLoading ||
    availabilityLoading;

  const metrics = useMemo(() => {
    const totalHotels = hotels.length;
    const totalReservations = reservations.length;
    const totalRoomTypes = roomTypes.length;
    const totalAvailable = availability.reduce(
      (sum, a) => sum + a.availableRooms,
      0,
    );

    return {
      totalHotels,
      totalReservations,
      totalRoomTypes,
      totalAvailable,
    };
  }, [hotels, reservations, roomTypes, availability]);

  const enrichedReservations = useMemo(() => {
    return reservations.map((reservation) => {
      const roomType = roomTypes.find((rt) => rt.id === reservation.roomTypeId);
      const hotel = roomType
        ? hotels.find((h) => h.id === roomType.hotelId)
        : null;
      return {
        ...reservation,
        hotelName: hotel?.name || "Unknown Hotel",
        roomTypeName: roomType?.name || "Unknown Room",
      };
    });
  }, [reservations, roomTypes, hotels]);

  if (isLoading) {
    return (
      <div className="flex flex-col">
        <Header
          title="Dashboard"
          description="Overview of your hotel operations"
        />
        <div className="flex items-center justify-center p-16">
          <Spinner className="h-8 w-8" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      <Header
        title="Dashboard"
        description="Overview of your hotel operations"
      />

      <div className="p-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <MetricCard
            title="Total Hotels"
            value={metrics.totalHotels}
            icon={Building2}
          />
          <MetricCard
            title="Reservations"
            value={metrics.totalReservations}
            icon={CalendarCheck}
          />
          <MetricCard
            title="Room Types"
            value={metrics.totalRoomTypes}
            icon={Users}
          />
          <MetricCard
            title="Available Rooms"
            value={metrics.totalAvailable}
            icon={BedDouble}
          />
        </div>

        <div className="mt-6">
          <RecentReservations reservations={enrichedReservations} />
        </div>
      </div>
    </div>
  );
}
