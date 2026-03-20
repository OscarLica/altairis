using Altairis.Domain.Entities;

namespace Altairis.Application.Interface
{
    public interface IReservationRepository
    {

        /// <summary>
        ///     agrega record de reserva
        /// </summary>
        /// <param name="reservation"></param>
        /// <returns></returns>
        Task<Reservation> AddAsync(Reservation reservation);

        /// <summary>
        ///     consulta listado de reservas
        /// </summary>
        /// <returns></returns>
        Task<List<Reservation>> GetAllAsync();
    }
}
