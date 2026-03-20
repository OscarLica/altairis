using Altairis.Application.Dtos;
using Altairis.Application.Interface;
using Altairis.Domain.Entities;

namespace Altairis.Application.UseCases
{
    public class CreateReservationUseCase
    {
        /// <summary>
        ///     servicio de reservas
        /// </summary>
        private readonly IReservationService _service;

        /// <summary>
        ///     constructor base
        /// </summary>
        /// <param name="service"></param>
        public CreateReservationUseCase(IReservationService service)
        {
            _service = service;
        }

        /// <summary>
        ///     ejecuta caso de uso
        /// </summary>
        /// <param name="hotelId"></param>
        /// <returns></returns>
        public async Task<Response> Execute(CreateReservationDto dto)
        {
            return await _service.CreateReservation(dto);
        }
    }
}
