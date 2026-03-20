"use client";

import { useState, useMemo } from "react";
import { Header } from "@/components/layout/header";
import { DataTable } from "@/components/shared/data-table";
import { SearchInput } from "@/components/shared/search-input";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useReservations, useHotels, useAllRoomTypes } from "@/hooks/use-api";
import { reservationsApi } from "@/lib/api";
import { Calendar, Building2, User, Plus } from "lucide-react";
import type { Reservation, CreateReservationDto } from "@/types";
import { useToast } from "@/components/ui/use-toast";

const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function formatDate(dateString: string): string {
  // Handle ISO date string
  const datePart = dateString.split("T")[0];
  const [, month, day] = datePart.split("-").map(Number);
  return `${months[month - 1]} ${day}`;
}

function calculateNights(checkIn: string, checkOut: string): number {
  // Parse dates directly to avoid timezone issues
  const inPart = checkIn.split("T")[0];
  const outPart = checkOut.split("T")[0];
  const [y1, m1, d1] = inPart.split("-").map(Number);
  const [y2, m2, d2] = outPart.split("-").map(Number);
  const start = Date.UTC(y1, m1 - 1, d1);
  const end = Date.UTC(y2, m2 - 1, d2);
  return Math.ceil((end - start) / (1000 * 60 * 60 * 24));
}

export default function ReservationsPage() {
  const {
    reservations,
    isLoading: reservationsLoading,
    mutate,
  } = useReservations();
  const { toast } = useToast();
  const { hotels, isLoading: hotelsLoading } = useHotels();
  const { roomTypes, isLoading: roomTypesLoading } = useAllRoomTypes(hotels);
  const [search, setSearch] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<CreateReservationDto>({
    roomTypeId: 0,
    guestName: "",
    checkIn: "",
    checkOut: "",
  });

  const isLoading = reservationsLoading || hotelsLoading || roomTypesLoading;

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

  const filteredReservations = useMemo(() => {
    if (!search) return enrichedReservations;
    const searchLower = search.toLowerCase();
    return enrichedReservations.filter(
      (r) =>
        r.guestName.toLowerCase().includes(searchLower) ||
        r.hotelName?.toLowerCase().includes(searchLower) ||
        r.roomTypeName?.toLowerCase().includes(searchLower),
    );
  }, [enrichedReservations, search]);

  const handleCreateReservation = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      let result = await reservationsApi.create({
        ...formData,
        checkIn: new Date(formData.checkIn).toISOString(),
        checkOut: new Date(formData.checkOut).toISOString(),
      });
      if (result.success) {
        await mutate();
        setFormData({
          roomTypeId: 0,
          guestName: "",
          checkIn: "",
          checkOut: "",
        });
        setIsFormOpen(false);
        toast({
          title: "Reservation created",
          description: "The reservation was created successfully.",
          variant: "default",
        });
      } else {
        toast({
          title: "Error",
          description: result.message,
          variant: "destructive",
        });
        console.info(result.message);
        setIsSubmitting(false);
      }
    } catch (error) {
      console.error("Failed to create reservation:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const columns = [
    {
      key: "client",
      header: "Guest",
      render: (
        reservation: Reservation & {
          hotelName?: string;
          roomTypeName?: string;
        },
      ) => (
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
            <User className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="font-medium text-foreground">
              {reservation.guestName}
            </p>
            <p className="text-sm text-muted-foreground">
              ID: {reservation.id}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: "hotel",
      header: "Hotel & Room",
      render: (
        reservation: Reservation & {
          hotelName?: string;
          roomTypeName?: string;
        },
      ) => (
        <div>
          <div className="flex items-center gap-1 font-medium text-foreground">
            <Building2 className="h-4 w-4 text-muted-foreground" />
            {reservation.hotelName}
          </div>
          <p className="text-sm text-muted-foreground">
            {reservation.roomTypeName}
          </p>
        </div>
      ),
    },
    {
      key: "dates",
      header: "Dates",
      render: (reservation: Reservation) => (
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <div>
            <p className="text-sm font-medium text-foreground">
              {formatDate(reservation.checkIn)} -{" "}
              {formatDate(reservation.checkOut)}
            </p>
            <p className="text-xs text-muted-foreground">
              {calculateNights(reservation.checkIn, reservation.checkOut)}{" "}
              nights
            </p>
          </div>
        </div>
      ),
    },
  ];

  if (isLoading) {
    return (
      <div className="flex flex-col">
        <Header
          title="Reservations"
          description="Manage all hotel reservations"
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
        title="Reservations"
        description="Manage all hotel reservations"
      />

      <div className="p-6">
        <div className="mb-6 flex items-center justify-between">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search reservations..."
            className="w-80"
          />
          <Button
            onClick={() => setIsFormOpen(true)}
            disabled={roomTypes.length === 0}
          >
            <Plus className="mr-2 h-4 w-4" />
            New Reservation
          </Button>
        </div>

        <DataTable
          data={filteredReservations}
          columns={columns}
          emptyMessage="No reservations found. Create your first reservation to get started."
        />
      </div>

      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Create New Reservation</DialogTitle>
            <DialogDescription>
              Fill in the details below to create a new reservation.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreateReservation} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="guestName">Guest Name</Label>
              <Input
                id="guestName"
                value={formData.guestName}
                onChange={(e) =>
                  setFormData({ ...formData, guestName: e.target.value })
                }
                placeholder="Enter guest name"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="roomType">Room Type</Label>
              <Select
                value={formData.roomTypeId ? String(formData.roomTypeId) : ""}
                onValueChange={(value) =>
                  setFormData({ ...formData, roomTypeId: Number(value) })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select room type" />
                </SelectTrigger>
                <SelectContent>
                  {roomTypes.map((rt) => {
                    const hotel = hotels.find((h) => h.id === rt.hotelId);
                    return (
                      <SelectItem key={rt.id} value={String(rt.id)}>
                        {rt.name} ({hotel?.name})
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="checkIn">Check In</Label>
                <Input
                  id="checkIn"
                  type="date"
                  value={formData.checkIn}
                  onChange={(e) =>
                    setFormData({ ...formData, checkIn: e.target.value })
                  }
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="checkOut">Check Out</Label>
                <Input
                  id="checkOut"
                  type="date"
                  value={formData.checkOut}
                  onChange={(e) =>
                    setFormData({ ...formData, checkOut: e.target.value })
                  }
                  required
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsFormOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting || !formData.roomTypeId}
              >
                {isSubmitting ? "Creating..." : "Create Reservation"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
