import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users } from "lucide-react";
import type { RoomType } from "@/types";

interface RoomTypeCardProps {
  roomType: RoomType;
}

export function RoomTypeCard({ roomType }: RoomTypeCardProps) {
  return (
    <Card className="transition-shadow hover:shadow-md">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <CardTitle className="text-lg font-semibold">
            {roomType.name}
          </CardTitle>
          <Badge variant="secondary">ID: {roomType.id}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Users className="h-4 w-4" />
          <span className="text-sm">Capacity: {roomType.capacity} guests</span>
        </div>
      </CardContent>
    </Card>
  );
}
