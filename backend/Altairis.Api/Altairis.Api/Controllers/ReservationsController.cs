using Altairis.Application.Dtos;
using Altairis.Application.UseCases;
using Altairis.Domain.Entities;
using Microsoft.AspNetCore.Mvc;

namespace Altairis.Api.Controllers
{
    [ApiController]
    [Route("reservations")]
    public class ReservationsController : ControllerBase
    {
        /// <summary>
        ///     caso de uso creacion de reserva
        /// </summary>
        private readonly CreateReservationUseCase _create;

        /// <summary>
        ///     caso de uso obtener reserva
        /// </summary>
        private readonly GetReservationsUseCase _get;

        /// <summary>
        ///     constructor base inicializa dependecias
        /// </summary>
        /// <param name="create"></param>
        /// <param name="get"></param>
        public ReservationsController(CreateReservationUseCase create, GetReservationsUseCase get)
        {
            _create = create;
            _get = get;
        }

        /// <summary>
        ///     endpoint crear reserva
        /// </summary>
        /// <param name="dto"></param>
        /// <returns></returns>
        [HttpPost]
        [ProducesResponseType(typeof(Response), StatusCodes.Status201Created)]
        [ProducesResponseType(typeof(Response), StatusCodes.Status500InternalServerError)]
        public async Task<IActionResult> Create(CreateReservationDto dto)
        {
            var result = await _create.Execute(dto);
            return StatusCode(StatusCodes.Status201Created,result);
        }

        /// <summary>
        ///     consulta listado de reservas
        /// </summary>
        /// <returns></returns>
        [HttpGet]
        [ProducesResponseType(typeof(List<Reservation>), StatusCodes.Status200OK)]
        [ProducesResponseType(typeof(Response), StatusCodes.Status500InternalServerError)]
        public async Task<IActionResult> Get()
        {
            var result = await _get.Execute();
            return Ok(result);
        }
    }
}
