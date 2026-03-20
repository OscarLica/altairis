using Altairis.Application.Interface;
using Altairis.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Altairis.Application.UseCases
{
    public class GetRoomTypesByHotelUseCase
    {
        /// <summary>
        /// servicio de tipo habitaciones
        /// </summary>
        private readonly IRoomTypeService _service;

        /// <summary>
        ///     constructor base
        /// </summary>
        /// <param name="service"></param>
        public GetRoomTypesByHotelUseCase(IRoomTypeService service)
        {
            _service = service;
        }

        /// <summary>
        ///     ejecuta caso de uso
        /// </summary>
        /// <param name="hotelId"></param>
        /// <returns></returns>
        public async Task<List<RoomType>> Execute(int hotelId)
        {
            return await _service.GetByHotel(hotelId);
        }
    }
}
