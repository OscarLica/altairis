using Altairis.Application.Dtos;
using Altairis.Application.Interface;
using Altairis.Domain.Entities;

namespace Altairis.Application.UseCases
{
    public class CreateHotelUseCase
    {
        /// <summary>
        /// servicio de hotel
        /// </summary>
        private readonly IHotelService _service;

        /// <summary>
        ///     constructor base
        /// </summary>
        /// <param name="service"></param>
        public CreateHotelUseCase(IHotelService service)
        {
            _service = service;
        }

        /// <summary>
        ///     ejecuta caso de uso
        /// </summary>
        /// <param name="hotelId"></param>
        /// <returns></returns>
        public async Task<Hotel> Execute(CreateHotelDto dto)
        {
            return await _service.CreateHotel(dto);
        }
    }
}
