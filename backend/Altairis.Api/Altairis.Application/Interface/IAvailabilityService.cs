using Altairis.Application.Dtos;
using Altairis.Domain.Entities;

namespace Altairis.Application.Interface
{
    public interface IAvailabilityService
    {
        /// <summary>
        ///     crea nueva disponibilidad
        /// </summary>
        /// <param name="dto"></param>
        /// <returns></returns>
        Task<Response> CreateAvailability(CreateAvailabilityDto dto);

        /// <summary>
        ///     obtiene disponibilidad por tipo de habitacion
        /// </summary>
        /// <param name="roomTypeId"></param>
        /// <returns></returns>
        Task<List<Availability>> GetAvailability(int roomTypeId);
    }
}
