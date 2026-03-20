using Altairis.Application.Dtos;
using Altairis.Application.UseCases;
using Altairis.Domain.Entities;
using Microsoft.AspNetCore.Mvc;

namespace Altairis.Api.Controllers
{
    [ApiController]
    [Route("room-types")]
    public class RoomTypesController : ControllerBase
    {
        /// <summary>
        ///     caso de uso crear roomtypes
        /// </summary>
        private readonly CreateRoomTypeUseCase _create;

        /// <summary>
        ///     caso de uso obtener rooms types
        /// </summary>
        private readonly GetRoomTypesByHotelUseCase _getByHotel;

        /// <summary>
        ///     constructor base, inicializa dependencias
        /// </summary>
        /// <param name="create"></param>
        /// <param name="getByHotel"></param>
        public RoomTypesController(
            CreateRoomTypeUseCase create,
            GetRoomTypesByHotelUseCase getByHotel)
        {
            _create = create;
            _getByHotel = getByHotel;
        }

        /// <summary>
        ///     endpoint crear room type
        /// </summary>
        /// <param name="dto"></param>
        /// <returns></returns>
        [HttpPost]
        [ProducesResponseType(typeof(RoomType), StatusCodes.Status201Created)]
        [ProducesResponseType(typeof(Response), StatusCodes.Status500InternalServerError)]
        public async Task<IActionResult> Create(CreateRoomTypeDto dto)
        {
            var result = await _create.Execute(dto);
            return StatusCode(StatusCodes.Status201Created, result);
        }

        /// <summary>
        ///     endpoint consulta room types por hotel
        /// </summary>
        /// <param name="hotelId"></param>
        /// <returns></returns>
        [HttpGet("by-hotel/{hotelId}")]
        [ProducesResponseType(typeof(List<RoomType>), StatusCodes.Status200OK)]
        [ProducesResponseType(typeof(Response), StatusCodes.Status500InternalServerError)]
        public async Task<IActionResult> GetByHotel(int hotelId)
        {
            var result = await _getByHotel.Execute(hotelId);
            return Ok(result);
        }
    }
}
