"use client";

import { useState, useMemo } from "react";
import { Header } from "@/components/layout/header";
import { AvailabilityGrid } from "@/components/availability/availability-grid";
import { Card, CardContent } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";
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
import {
  useHotels,
  useAllRoomTypes,
  useAllAvailability,
} from "@/hooks/use-api";
import { availabilityApi } from "@/lib/api";
import { Calendar, Building2, Plus } from "lucide-react";
import type { CreateAvailabilityDto } from "@/types";

export default function AvailabilityPage() {
  const { hotels, isLoading: hotelsLoading } = useHotels();
  const { roomTypes, isLoading: roomTypesLoading } = useAllRoomTypes(hotels);
  const {
    availability,
    isLoading: availabilityLoading,
    mutate,
  } = useAllAvailability(roomTypes);
  const [selectedHotel, setSelectedHotel] = useState<string>("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<CreateAvailabilityDto>({
    roomTypeId: 0,
    startDate: "",
    endDate: "",
    availableRooms: 0,
  });

  const isLoading = hotelsLoading || roomTypesLoading || availabilityLoading;

  useMemo(() => {
    if (hotels.length > 0 && !selectedHotel) {
      setSelectedHotel(String(hotels[0].id));
    }
  }, [hotels, selectedHotel]);

  const filteredRoomTypes = useMemo(() => {
    if (!selectedHotel) return [];
    return roomTypes.filter((room) => String(room.hotelId) === selectedHotel);
  }, [selectedHotel, roomTypes]);

  const filteredAvailability = useMemo(() => {
    const roomTypeIds = filteredRoomTypes.map((rt) => rt.id);
    return availability.filter((a) => roomTypeIds.includes(a.roomTypeId));
  }, [availability, filteredRoomTypes]);

  const dates = useMemo(() => {
    const uniqueDates = [...new Set(availability.map((a) => a.date))];
    return uniqueDates.sort();
  }, [availability]);

  const selectedHotelData = hotels.find((h) => String(h.id) === selectedHotel);

  const summaryStats = useMemo(() => {
    const todayAvailability = filteredAvailability.filter(
      (a) => a.date === dates[0],
    );
    const totalAvailable = todayAvailability.reduce(
      (sum, a) => sum + a.availableRooms,
      0,
    );
    const totalRoomTypes = filteredRoomTypes.length;

    return { totalAvailable, totalRoomTypes };
  }, [filteredAvailability, filteredRoomTypes, dates]);

  const handleCreateAvailability = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await availabilityApi.create({
        ...formData,
        startDate: new Date(formData.startDate).toISOString(),
        endDate: new Date(formData.endDate).toISOString(),
      });
      await mutate();
      setFormData({
        roomTypeId: 0,
        startDate: "",
        endDate: "",
        availableRooms: 0,
      });
      setIsFormOpen(false);
    } catch (error) {
      console.error("Failed to create availability:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col">
        <Header
          title="Availability"
          description="View and manage room availability"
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
        title="Availability"
        description="View and manage room availability"
      />

      <div className="p-6">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Select value={selectedHotel} onValueChange={setSelectedHotel}>
              <SelectTrigger className="w-80">
                <SelectValue placeholder="Select a hotel" />
              </SelectTrigger>
              <SelectContent>
                {hotels.map((hotel) => (
                  <SelectItem key={hotel.id} value={String(hotel.id)}>
                    {hotel.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {selectedHotelData && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Building2 className="h-4 w-4" />
                <span>
                  {selectedHotelData.city}, {selectedHotelData.country}
                </span>
              </div>
            )}
          </div>
          <Button
            onClick={() => setIsFormOpen(true)}
            disabled={roomTypes.length === 0}
          >
            <Plus className="mr-2 h-4 w-4" />
            Set Availability
          </Button>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-2">
          <Card>
            <CardContent className="flex items-center gap-4 p-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-100">
                <Calendar className="h-6 w-6 text-emerald-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Available Rooms (Today)
                </p>
                <p className="text-2xl font-bold text-foreground">
                  {summaryStats.totalAvailable}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-4 p-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100">
                <Building2 className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Room Types
                </p>
                <p className="text-2xl font-bold text-foreground">
                  {summaryStats.totalRoomTypes}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mb-4">
          <h3 className="text-lg font-semibold text-foreground">
            Availability Overview
          </h3>
          <p className="text-sm text-muted-foreground">
            Available rooms per day. Color indicates availability level.
          </p>
        </div>

        <div className="mb-6 flex items-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded border border-emerald-200 bg-emerald-100" />
            <span className="text-muted-foreground">
              High availability (6+)
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded border border-yellow-200 bg-yellow-100" />
            <span className="text-muted-foreground">Medium (3-5)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded border border-amber-200 bg-amber-100" />
            <span className="text-muted-foreground">Low (1-2)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded border border-red-200 bg-red-100" />
            <span className="text-muted-foreground">Sold out</span>
          </div>
        </div>

        {filteredRoomTypes.length > 0 && dates.length > 0 ? (
          <AvailabilityGrid
            roomTypes={filteredRoomTypes}
            availability={filteredAvailability}
            dates={dates}
          />
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
              <Calendar className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium text-foreground">
              No availability data
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {hotels.length === 0
                ? "Add hotels first"
                : filteredRoomTypes.length === 0
                  ? "Add room types to this hotel first"
                  : "Set availability for room types to see data"}
            </p>
          </div>
        )}
      </div>

      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Set Room Availability</DialogTitle>
            <DialogDescription>
              Define the number of available rooms for a date range.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreateAvailability} className="space-y-4">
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
                <Label htmlFor="startDate">Start Date</Label>
                <Input
                  id="startDate"
                  type="date"
                  value={formData.startDate}
                  onChange={(e) =>
                    setFormData({ ...formData, startDate: e.target.value })
                  }
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="endDate">End Date</Label>
                <Input
                  id="endDate"
                  type="date"
                  value={formData.endDate}
                  onChange={(e) =>
                    setFormData({ ...formData, endDate: e.target.value })
                  }
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="availableRooms">Available Rooms</Label>
              <Input
                id="availableRooms"
                type="number"
                min={0}
                value={formData.availableRooms}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    availableRooms: Number(e.target.value),
                  })
                }
                required
              />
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
                {isSubmitting ? "Saving..." : "Save Availability"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
