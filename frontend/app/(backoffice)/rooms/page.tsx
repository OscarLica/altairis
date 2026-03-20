'use client'

import { useState, useMemo } from 'react'
import { Header } from '@/components/layout/header'
import { RoomTypeCard } from '@/components/rooms/room-type-card'
import { SearchInput } from '@/components/shared/search-input'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useHotels, useAllRoomTypes } from '@/hooks/use-api'
import { roomTypesApi } from '@/lib/api'
import { Building2, Plus } from 'lucide-react'
import type { CreateRoomTypeDto } from '@/types'

export default function RoomsPage() {
  const { hotels, isLoading: hotelsLoading } = useHotels()
  const { roomTypes, isLoading: roomTypesLoading, mutate } = useAllRoomTypes(hotels)
  const [search, setSearch] = useState('')
  const [selectedHotel, setSelectedHotel] = useState<string>('all')
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState<CreateRoomTypeDto>({
    hotelId: 0,
    name: '',
    capacity: 2,
  })

  const isLoading = hotelsLoading || roomTypesLoading

  const filteredRoomTypes = useMemo(() => {
    let filtered = roomTypes

    if (selectedHotel !== 'all') {
      filtered = filtered.filter((room) => String(room.hotelId) === selectedHotel)
    }

    if (search) {
      const searchLower = search.toLowerCase()
      filtered = filtered.filter((room) =>
        room.name.toLowerCase().includes(searchLower)
      )
    }

    return filtered
  }, [selectedHotel, search, roomTypes])

  const groupedRoomTypes = useMemo(() => {
    const groups: Record<string, typeof filteredRoomTypes> = {}

    filteredRoomTypes.forEach((room) => {
      const hotel = hotels.find((h) => h.id === room.hotelId)
      const hotelName = hotel?.name || 'Unknown Hotel'

      if (!groups[hotelName]) {
        groups[hotelName] = []
      }
      groups[hotelName].push(room)
    })

    return groups
  }, [filteredRoomTypes, hotels])

  const handleCreateRoomType = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      await roomTypesApi.create(formData)
      await mutate()
      setFormData({ hotelId: 0, name: '', capacity: 2 })
      setIsFormOpen(false)
    } catch (error) {
      console.error('Failed to create room type:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isLoading) {
    return (
      <div className="flex flex-col">
        <Header title="Room Types" description="Manage room types across all hotels" />
        <div className="flex items-center justify-center p-16">
          <Spinner className="h-8 w-8" />
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col">
      <Header title="Room Types" description="Manage room types across all hotels" />

      <div className="p-6">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <SearchInput
              value={search}
              onChange={setSearch}
              placeholder="Search room types..."
              className="w-80"
            />
            <Select value={selectedHotel} onValueChange={setSelectedHotel}>
              <SelectTrigger className="w-64">
                <SelectValue placeholder="Filter by hotel" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Hotels</SelectItem>
                {hotels.map((hotel) => (
                  <SelectItem key={hotel.id} value={String(hotel.id)}>
                    {hotel.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Button onClick={() => setIsFormOpen(true)} disabled={hotels.length === 0}>
            <Plus className="mr-2 h-4 w-4" />
            New Room Type
          </Button>
        </div>

        {Object.entries(groupedRoomTypes).length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
              <Building2 className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium text-foreground">No room types found</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {hotels.length === 0
                ? 'Add hotels first, then create room types'
                : 'Try adjusting your search or filter criteria'}
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {Object.entries(groupedRoomTypes).map(([hotelName, rooms]) => (
              <div key={hotelName}>
                <div className="mb-4 flex items-center gap-2">
                  <Building2 className="h-5 w-5 text-primary" />
                  <h2 className="text-lg font-semibold text-foreground">{hotelName}</h2>
                  <span className="text-sm text-muted-foreground">
                    ({rooms.length} room types)
                  </span>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {rooms.map((room) => (
                    <RoomTypeCard key={room.id} roomType={room} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Add New Room Type</DialogTitle>
            <DialogDescription>
              Create a new room type for one of your hotels.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreateRoomType} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="hotel">Hotel</Label>
              <Select
                value={formData.hotelId ? String(formData.hotelId) : ''}
                onValueChange={(value) =>
                  setFormData({ ...formData, hotelId: Number(value) })
                }
              >
                <SelectTrigger>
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
            </div>
            <div className="space-y-2">
              <Label htmlFor="name">Room Type Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Standard Double, Suite"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="capacity">Capacity (guests)</Label>
              <Input
                id="capacity"
                type="number"
                min={1}
                value={formData.capacity}
                onChange={(e) =>
                  setFormData({ ...formData, capacity: Number(e.target.value) })
                }
                required
              />
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <Button type="button" variant="outline" onClick={() => setIsFormOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting || !formData.hotelId}>
                {isSubmitting ? 'Creating...' : 'Create Room Type'}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
