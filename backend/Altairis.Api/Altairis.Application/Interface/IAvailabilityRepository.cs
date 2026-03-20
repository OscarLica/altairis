using Altairis.Domain.Entities;

namespace Altairis.Application.Interface
{
    public interface IAvailabilityRepository
    {
        /// <summary>
        ///     agrega listado de disponibilidades
        /// </summary>
        /// <param name="availability"></param>
        /// <returns></returns>
        Task AddRangeAsync(List<Availability> availability);

        /// <summary>
        ///     obtiene disponibilidad por tipo habitacion
        /// </summary>
        /// <param name="roomTypeId"></param>
        /// <returns></returns>
        Task<List<Availability>> GetByRoomType(int roomTypeId);

        /// <summary>
        ///     obtiene disponibilidad por tipo de habitacion y rango de fechas
        /// </summary>
        /// <param name="roomTypeId"></param>
        /// <param name="start"></param>
        /// <param name="end"></param>
        /// <returns></returns>
        Task<List<Availability>> GetRange(int roomTypeId, DateTime start, DateTime end);

        /// <summary>
        ///     actualiza listado de disponibilidad
        /// </summary>
        /// <param name="availability"></param>
        /// <returns></returns>
        Task UpdateRange(List<Availability> availability);
    }
}
