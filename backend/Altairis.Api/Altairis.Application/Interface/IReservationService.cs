using Altairis.Application.Dtos;
using Altairis.Domain.Entities;

namespace Altairis.Application.Interface
{
    public interface IReservationService
    {

        /// <summary>
        ///     crea nuevo record de reserva
        /// </summary>
        /// <param name="dto"></param>
        /// <returns></returns>
        Task<Response> CreateReservation(CreateReservationDto dto);

        /// <summary>
        ///     consulta listado de reservas
        /// </summary>
        /// <returns></returns>
        Task<List<Reservation>> GetReservations();
    }
}
