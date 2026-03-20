using Altairis.Application.Dtos;
using Altairis.Application.UseCases;
using Altairis.Domain.Entities;
using Microsoft.AspNetCore.Mvc;

namespace Altairis.Api.Controllers
{
    [ApiController]
    [Route("availability")]
    public class AvailabilityController : ControllerBase
    {
        /// <summary>
        ///  caso de uso creacion disponibilidad
        /// </summary>
        private readonly CreateAvailabilityUseCase _create;

        /// <summary>
        ///     caso de uso obtener disponibilidad
        /// </summary>
        private readonly GetAvailabilityUseCase _get;


        /// <summary>
        ///     constructor base, inicializacion de dependencias
        /// </summary>
        /// <param name="create"></param>
        /// <param name="get"></param>
        public AvailabilityController(
            CreateAvailabilityUseCase create,
            GetAvailabilityUseCase get)
        {
            _create = create;
            _get = get;
        }

        /// <summary>
        ///     endpoint crear disponibilidad
        /// </summary>
        /// <param name="dto"></param>
        /// <returns></returns>
        [HttpPost]
        [ProducesResponseType(typeof(Response), StatusCodes.Status201Created)]
        [ProducesResponseType(typeof(Response), StatusCodes.Status500InternalServerError)]
        public async Task<IActionResult> Create(CreateAvailabilityDto dto)
        {
            var availability = await _create.Execute(dto);
            return StatusCode(StatusCodes.Status201Created,availability);
        }

        /// <summary>
        ///     obtiene disponibilidad por roomtype
        /// </summary>
        /// <param name="roomTypeId"></param>
        /// <returns></returns>
        [HttpGet("{roomTypeId}")]
        [ProducesResponseType(typeof(List<Availability>), StatusCodes.Status200OK)]
        [ProducesResponseType(typeof(Response), StatusCodes.Status500InternalServerError)]
        public async Task<IActionResult> Get(int roomTypeId)
        {
            var result = await _get.Execute(roomTypeId);
            return Ok(result);
        }
    }
}
