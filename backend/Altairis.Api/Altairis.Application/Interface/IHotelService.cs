using Altairis.Application.Dtos;
using Altairis.Domain.Entities;

namespace Altairis.Application.Interface
{
    public interface IHotelService
    {
        /// <summary>
        ///  crea nuevo record hotel
        /// </summary>
        /// <param name="dto"></param>
        /// <returns></returns>
        Task<Hotel> CreateHotel(CreateHotelDto dto);

        /// <summary>
        ///     obtiene listado de hotel
        /// </summary>
        /// <returns></returns>
        Task<List<Hotel>> GetHotels();
    }
}
