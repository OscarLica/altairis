"use client";

import { useState, useMemo } from "react";
import { Header } from "@/components/layout/header";
import { DataTable } from "@/components/shared/data-table";
import { SearchInput } from "@/components/shared/search-input";
import { HotelForm } from "@/components/hotels/hotel-form";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { Plus, MapPin, Building2 } from "lucide-react";
import { useHotels } from "@/hooks/use-api";
import { hotelsApi } from "@/lib/api";
import type { Hotel, CreateHotelDto } from "@/types";

export default function HotelsPage() {
  const { hotels, isLoading, mutate } = useHotels();
  const [search, setSearch] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const filteredHotels = useMemo(() => {
    if (!search) return hotels;
    const searchLower = search.toLowerCase();
    return hotels.filter(
      (hotel) =>
        hotel.name.toLowerCase().includes(searchLower) ||
        hotel.city.toLowerCase().includes(searchLower) ||
        hotel.country.toLowerCase().includes(searchLower),
    );
  }, [hotels, search]);

  const handleCreateHotel = async (data: CreateHotelDto) => {
    setIsSubmitting(true);
    try {
      await hotelsApi.create(data);
      await mutate();
    } catch (error) {
      console.error("Failed to create hotel:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const columns = [
    {
      key: "name",
      header: "Hotel Name",
      render: (hotel: Hotel) => (
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Building2 className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="font-medium text-foreground">{hotel.name}</p>
            <p className="text-sm text-muted-foreground">ID: {hotel.id}</p>
          </div>
        </div>
      ),
    },
    {
      key: "location",
      header: "Location",
      render: (hotel: Hotel) => (
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-muted-foreground" />
          <span>
            {hotel.city}, {hotel.country}
          </span>
        </div>
      ),
    },
  ];

  if (isLoading) {
    return (
      <div className="flex flex-col">
        <Header title="Hotels" description="Manage your hotel portfolio" />
        <div className="flex items-center justify-center p-16">
          <Spinner className="h-8 w-8" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      <Header title="Hotels" description="Manage your hotel portfolio" />

      <div className="p-6">
        <div className="mb-6 flex items-center justify-between">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search hotels..."
            className="w-80"
          />
          <Button onClick={() => setIsFormOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            New Hotel
          </Button>
        </div>

        <DataTable
          data={filteredHotels}
          columns={columns}
          emptyMessage="No hotels found. Add your first hotel to get started."
        />
      </div>

      <HotelForm
        open={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleCreateHotel}
        isSubmitting={isSubmitting}
      />
    </div>
  );
}
