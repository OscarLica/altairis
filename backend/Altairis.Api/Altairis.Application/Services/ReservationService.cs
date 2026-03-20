using Altairis.Application.Dtos;
using Altairis.Application.Interface;
using Altairis.Domain.Entities;

namespace Altairis.Application.Services
{
    public class ReservationService : IReservationService
    {
        /// <summary>
        ///     repositorio de reservas
        /// </summary>
        private readonly IReservationRepository _reservationRepo;

        /// <summary>
        ///     repositorio de disponibilidades
        /// </summary>
        private readonly IAvailabilityRepository _availabilityRepo;

        /// <summary>
        ///     repositorio de tipo habitaciones
        /// </summary>
        private readonly IRoomTypeRepository _roomTypeRepository;

        /// <summary>
        ///     constructor base
        /// </summary>
        /// <param name="reservationRepo"></param>
        /// <param name="availabilityRepo"></param>
        /// <param name="roomTypeRepository"></param>
        public ReservationService(
            IReservationRepository reservationRepo,
            IAvailabilityRepository availabilityRepo,
            IRoomTypeRepository roomTypeRepository)
        {
            _reservationRepo = reservationRepo;
            _availabilityRepo = availabilityRepo;
            _roomTypeRepository = roomTypeRepository;
        }

        /// <inheritdoc/>
        public async Task<Response> CreateReservation(CreateReservationDto dto)
        {
            if (dto.CheckOut <= dto.CheckIn)
               return new Response {success = false, message = "Invalid date range" };

            var availability = await _availabilityRepo.GetRange(
                dto.RoomTypeId,
                dto.CheckIn,
                dto.CheckOut.AddDays(-1)
            );
            
            if (availability.Any(a => a.AvailableRooms <= 0))
                return new Response { success = false, message = "No availability" };

            foreach (var day in availability)
                day.AvailableRooms -= 1;

            await _availabilityRepo.UpdateRange(availability);

            try
            {
                var roomType = await _roomTypeRepository.GetBylId(dto.RoomTypeId);
                var reservation = new Reservation
                {
                    RoomTypeId = dto.RoomTypeId,
                    HotelId = roomType.HotelId,
                    GuestName = dto.GuestName,
                    CheckIn = dto.CheckIn,
                    CheckOut = dto.CheckOut
                };

                var resevation =  await _reservationRepo.AddAsync(reservation);
                return new Response { };
            }
            catch (Exception ex)
            {
                return new Response { success = false, message = ex.Message};
            }
        }

        /// <inheritdoc/>
        public async Task<List<Reservation>> GetReservations()
        {
            return await _reservationRepo.GetAllAsync();
        }
    }
}
