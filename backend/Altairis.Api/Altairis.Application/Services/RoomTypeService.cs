using Altairis.Application.Dtos;
using Altairis.Application.Interface;
using Altairis.Domain.Entities;

namespace Altairis.Application.Services
{
    public class RoomTypeService : IRoomTypeService
    {
        /// <summary>
        ///     repositorio de tipo habitaciones
        /// </summary>
        private readonly IRoomTypeRepository _roomRepo;

        /// <summary>
        ///     repositorio de hotel
        /// </summary>
        private readonly IHotelRepository _hotelRepo;

        /// <summary>
        ///     constructor base
        /// </summary>
        /// <param name="roomRepo"></param>
        /// <param name="hotelRepo"></param>
        public RoomTypeService(
            IRoomTypeRepository roomRepo,
            IHotelRepository hotelRepo)
        {
            _roomRepo = roomRepo;
            _hotelRepo = hotelRepo;
        }

        /// <inheritdoc/>
        public async Task<RoomType> CreateRoomType(CreateRoomTypeDto dto)
        {
            var hotel = await _hotelRepo.GetByIdAsync(dto.HotelId);

            if (hotel == null)
                throw new Exception("Hotel does not exist");

            var roomType = new RoomType
            {
                HotelId = dto.HotelId,
                Name = dto.Name,
                Capacity = dto.Capacity
            };

            return await _roomRepo.AddAsync(roomType);
        }

        /// <inheritdoc/>
        public async Task<List<RoomType>> GetByHotel(int hotelId)
        {
            return await _roomRepo.GetByHotelId(hotelId);
        }
    }
}
