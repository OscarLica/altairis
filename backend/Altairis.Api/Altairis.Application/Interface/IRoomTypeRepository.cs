using Altairis.Domain.Entities;

namespace Altairis.Application.Interface
{
    public interface IRoomTypeRepository
    {

        /// <summary>
        ///     agrega nuevo tipo de habitacion
        /// </summary>
        /// <param name="roomType"></param>
        /// <returns></returns>
        Task<RoomType> AddAsync(RoomType roomType);

        /// <summary>
        ///     obtiene listado de tipo de habitaciones por hotelid
        /// </summary>
        /// <param name="hotelId"></param>
        /// <returns></returns>
        Task<List<RoomType>> GetByHotelId(int hotelId);

        /// <summary>
        ///     obtiene record por id
        /// </summary>
        /// <param name="id"></param>
        /// <returns></returns>
        Task<RoomType> GetBylId(int id);
    }
}
