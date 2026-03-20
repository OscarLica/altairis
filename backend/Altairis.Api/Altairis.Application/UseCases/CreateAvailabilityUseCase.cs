using Altairis.Application.Dtos;
using Altairis.Application.Interface;

namespace Altairis.Application.UseCases
{
    public class CreateAvailabilityUseCase
    {
        /// <summary>
        ///     servicio de disponibilidades
        /// </summary>
        private readonly IAvailabilityService _service;

        /// <summary>
        ///     constructor base
        /// </summary>
        /// <param name="service"></param>
        public CreateAvailabilityUseCase(IAvailabilityService service)
        {
            _service = service;
        }

        /// <summary>
        ///     ejecuta caso de uso
        /// </summary>
        /// <param name="hotelId"></param>
        /// <returns></returns>
        public async Task<Response> Execute(CreateAvailabilityDto dto)
        {
            return await _service.CreateAvailability(dto);
        }
    }
}
