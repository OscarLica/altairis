"use client";

import { cn } from "@/lib/utils";
import type { Availability, RoomType } from "@/types";

interface AvailabilityGridProps {
  roomTypes: RoomType[];
  availability: Availability[];
  dates: string[];
}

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
const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function AvailabilityGrid({
  roomTypes,
  availability,
  dates,
}: AvailabilityGridProps) {
  const getAvailabilityData = (roomTypeId: number, date: string) => {
    return availability.find(
      (a) => a.roomTypeId === roomTypeId && a.date === date,
    );
  };

  const getAvailabilityColor = (available: number) => {
    if (available === 0) return "bg-red-100 text-red-700 border-red-200";
    if (available <= 2) return "bg-amber-100 text-amber-700 border-amber-200";
    if (available <= 5)
      return "bg-yellow-100 text-yellow-700 border-yellow-200";
    return "bg-emerald-100 text-emerald-700 border-emerald-200";
  };

  const formatDate = (dateStr: string) => {
    const [datePart] = dateStr.split("T");
    const [year, month, day] = datePart.split("-").map(Number);
    const date = new Date(year, month - 1, day);
    return {
      day: days[date.getDay()],
      date: day,
      month: months[month - 1],
    };
  };

  return (
    <div className="overflow-x-auto rounded-lg border border-border bg-card">
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b border-border bg-muted/50">
            <th className="sticky left-0 z-10 min-w-[200px] border-r border-border bg-muted/50 px-4 py-3 text-left text-sm font-semibold text-foreground">
              Room Type
            </th>
            {dates.map((date) => {
              const formatted = formatDate(date);
              return (
                <th key={date} className="min-w-[80px] px-2 py-3 text-center">
                  <div className="text-xs font-medium text-muted-foreground">
                    {formatted.day}
                  </div>
                  <div className="text-sm font-semibold text-foreground">
                    {formatted.date}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {formatted.month}
                  </div>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {roomTypes.map((roomType, index) => (
            <tr
              key={roomType.id}
              className={cn(
                "border-b border-border transition-colors hover:bg-muted/30",
                index === roomTypes.length - 1 && "border-b-0",
              )}
            >
              <td className="sticky left-0 z-10 border-r border-border bg-card px-4 py-3">
                <div className="font-medium text-foreground">
                  {roomType.name}
                </div>
                <div className="text-xs text-muted-foreground">
                  Capacity: {roomType.capacity}
                </div>
              </td>
              {dates.map((date) => {
                const data = getAvailabilityData(roomType.id, date);
                if (!data) {
                  return (
                    <td key={date} className="px-2 py-3 text-center">
                      <div className="flex h-10 items-center justify-center rounded-md border border-border bg-muted/50 text-sm text-muted-foreground">
                        -
                      </div>
                    </td>
                  );
                }
                return (
                  <td key={date} className="px-2 py-3 text-center">
                    <div
                      className={cn(
                        "flex h-10 items-center justify-center rounded-md border text-sm font-medium",
                        getAvailabilityColor(data.availableRooms),
                      )}
                    >
                      {data.availableRooms}
                    </div>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
