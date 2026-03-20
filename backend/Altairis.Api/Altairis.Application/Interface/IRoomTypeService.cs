using Altairis.Application.Dtos;
using Altairis.Domain.Entities;

namespace Altairis.Application.Interface
{
    public interface IRoomTypeService
    {
        /// <summary>
        ///     crea nuevo record tipo habitacion
        /// </summary>
        /// <param name="dto"></param>
        /// <returns></returns>
        Task<RoomType> CreateRoomType(CreateRoomTypeDto dto);

        /// <summary>
        ///     obtiene listado de tipo habitaciones por hotelid
        /// </summary>
        /// <param name="hotelId"></param>
        /// <returns></returns>
        Task<List<RoomType>> GetByHotel(int hotelId);
    }
}
