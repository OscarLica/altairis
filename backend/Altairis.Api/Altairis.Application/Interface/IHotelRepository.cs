using Altairis.Domain.Entities;

namespace Altairis.Application.Interface
{
    public interface IHotelRepository
    {
        /// <summary>
        ///     agrega record
        /// </summary>
        /// <param name="hotel"></param>
        /// <returns></returns>
        Task<Hotel> AddAsync(Hotel hotel);

        /// <summary>
        ///     obtiene listado de hoteles
        /// </summary>
        /// <returns></returns>
        Task<List<Hotel>> GetAllAsync();

        /// <summary>
        ///     consulta por id
        /// </summary>
        /// <param name="id"></param>
        /// <returns></returns>
        Task<Hotel?> GetByIdAsync(int id);
    }
}
