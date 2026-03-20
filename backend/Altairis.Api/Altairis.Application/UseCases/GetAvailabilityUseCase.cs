using Altairis.Application.Interface;
using Altairis.Domain.Entities;

namespace Altairis.Application.UseCases
{
    public class GetAvailabilityUseCase
    {
        /// <summary>
        ///     servicio de disponibilidades
        /// </summary>
        private readonly IAvailabilityService _service;

        /// <summary>
        ///     constructor base
        /// </summary>
        /// <param name="service"></param>
        public GetAvailabilityUseCase(IAvailabilityService service)
        {
            _service = service;
        }

        /// <summary>
        ///     ejecuta caso de uso
        /// </summary>
        /// <param name="hotelId"></param>
        /// <returns></returns>
        public async Task<List<Availability>> Execute(int roomTypeId)
        {
            return await _service.GetAvailability(roomTypeId);
        }
    }
}
