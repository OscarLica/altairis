using Altairis.Application.Interface;
using Altairis.Domain.Entities;

namespace Altairis.Application.UseCases
{
    public class GetHotelsUseCase
    {
        /// <summary>
        ///     servicio de hotel
        /// </summary>
        private readonly IHotelService _service;

        /// <summary>
        ///     constructor base
        /// </summary>
        /// <param name="service"></param>
        public GetHotelsUseCase(IHotelService service)
        {
            _service = service;
        }

        /// <summary>
        ///     ejecuta caso de uso
        /// </summary>
        /// <param name="hotelId"></param>
        /// <returns></returns>
        public async Task<List<Hotel>> Execute()
        {
            return await _service.GetHotels();
        }
    }
}
