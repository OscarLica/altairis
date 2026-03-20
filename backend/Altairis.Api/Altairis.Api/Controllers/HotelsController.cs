using Altairis.Application.Dtos;
using Altairis.Application.UseCases;
using Altairis.Domain.Entities;
using Microsoft.AspNetCore.Mvc;

namespace Altairis.Api.Controllers
{
    [ApiController]
    [Route("hotels")]
    public class HotelsController : ControllerBase
    {
        /// <summary>
        ///     caso de uso creacion entidad <see cref="CreateHotelDto"/>
        /// </summary>
        private readonly CreateHotelUseCase _create;
        /// <summary>
        ///     caso de uso obtener entidad hotel
        /// </summary>
        private readonly GetHotelsUseCase _get;

        /// <summary>
        ///     constructor base inicializa dependencias
        /// </summary>
        /// <param name="create"></param>
        /// <param name="get"></param>
        public HotelsController(
            CreateHotelUseCase create,
            GetHotelsUseCase get)
        {
            _create = create;
            _get = get;
        }

        /// <summary>
        ///     endpont para crear <see cref="CreateHotelDto"/>
        /// </summary>
        /// <param name="dto"></param>
        /// <returns></returns>
        [HttpPost]
        [ProducesResponseType(typeof(Hotel), StatusCodes.Status201Created)]
        [ProducesResponseType(typeof(Response), StatusCodes.Status500InternalServerError)]
        public async Task<IActionResult> Create(CreateHotelDto dto)
        {
            var result = await _create.Execute(dto);
            return StatusCode(StatusCodes.Status201Created, result);
        }

        /// <summary>
        ///       Obtiene listado de hoteles
        /// </summary>
        /// <returns></returns>
        [HttpGet]
        [ProducesResponseType(typeof(List<Hotel>), StatusCodes.Status200OK)]
        [ProducesResponseType(typeof(Response), StatusCodes.Status500InternalServerError)]
        public async Task<IActionResult> Get()
        {
            var result = await _get.Execute();
            return Ok(result);
        }
    }
}
