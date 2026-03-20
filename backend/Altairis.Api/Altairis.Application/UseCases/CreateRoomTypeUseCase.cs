using Altairis.Application.Dtos;
using Altairis.Application.Interface;
using Altairis.Domain.Entities;

namespace Altairis.Application.UseCases
{
    public class CreateRoomTypeUseCase
    {
        /// <summary>
        ///     servicio de tipo habitaciones
        /// </summary>
        private readonly IRoomTypeService _service;

        /// <summary>
        ///     constructor base
        /// </summary>
        /// <param name="service"></param>
        public CreateRoomTypeUseCase(IRoomTypeService service)
        {
            _service = service;
        }

        /// <summary>
        ///     ejecuta caso de uso
        /// </summary>
        /// <param name="hotelId"></param>
        /// <returns></returns>
        public async Task<RoomType> Execute(CreateRoomTypeDto dto)
        {
            return await _service.CreateRoomType(dto);
        }
    }
}
