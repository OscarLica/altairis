using Altairis.Application.Interface;
using Altairis.Domain.Entities;

namespace Altairis.Application.UseCases
{
    public class GetReservationsUseCase
    {
        /// <summary>
        ///     servicio de reservas
        /// </summary>
        private readonly IReservationService _service;

        /// <summary>
        ///     constructor base
        /// </summary>
        /// <param name="service"></param>
        public GetReservationsUseCase(IReservationService service)
        {
            _service = service;
        }

        /// <summary>
        ///     ejecuta caso de uso
        /// </summary>
        /// <param name="hotelId"></param>
        /// <returns></returns>
        public async Task<List<Reservation>> Execute()
        {
            return await _service.GetReservations();
        }
    }
}
