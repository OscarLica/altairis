using Altairis.Application.Dtos;
using Altairis.Application.Interface;
using Altairis.Domain.Entities;

namespace Altairis.Application.Services
{
    public class HotelService : IHotelService
    {
        /// <summary>
        ///     repositorio de hotels
        /// </summary>
        private readonly IHotelRepository _repository;

        /// <summary>
        ///     constructor base, inicializa dependencias
        /// </summary>
        /// <param name="repository"></param>
        public HotelService(IHotelRepository repository)
        {
            _repository = repository;
        }

        /// <inheritdoc/>
        public async Task<Hotel> CreateHotel(CreateHotelDto dto)
        {
            if (string.IsNullOrEmpty(dto.Name))
                throw new Exception("Hotel name is required");

            var hotel = new Hotel
            {
                Name = dto.Name,
                City = dto.City,
                Country = dto.Country
            };

            return await _repository.AddAsync(hotel);
        }

        /// <inheritdoc/>
        public async Task<List<Hotel>> GetHotels()
        {
            return await _repository.GetAllAsync();
        }
    }
}
