import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Reservation } from "@/types";

interface RecentReservationsProps {
  reservations: (Reservation & { hotelName?: string; roomTypeName?: string })[];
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

function formatDate(dateString: string): string {
  const datePart = dateString.split("T")[0];
  const [, month, day] = datePart.split("-").map(Number);
  return `${months[month - 1]} ${day}`;
}

export function RecentReservations({ reservations }: RecentReservationsProps) {
  if (reservations.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold">
            Recent Reservations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-center text-muted-foreground py-8">
            No reservations yet
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base font-semibold">
          Recent Reservations
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {reservations.slice(0, 5).map((reservation) => (
            <div
              key={reservation.id}
              className="flex items-center justify-between rounded-lg border border-border p-4"
            >
              <div className="space-y-1">
                <p className="font-medium text-foreground">
                  {reservation.guestName}
                </p>
                <p className="text-sm text-muted-foreground">
                  {reservation.hotelName} - {reservation.roomTypeName}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-foreground">
                  {formatDate(reservation.checkIn)} -{" "}
                  {formatDate(reservation.checkOut)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
