using Altairis.Application.Dtos;
using Altairis.Application.Interface;
using Altairis.Domain.Entities;

namespace Altairis.Application.Services
{
    public class AvailabilityService : IAvailabilityService
    {
        /// <summary>
        ///     repositorio de disponibilidades
        /// </summary>
        private readonly IAvailabilityRepository _repo;

        /// <summary>
        ///     constructor base, incializacion de dependencias
        /// </summary>
        /// <param name="repo"></param>
        public AvailabilityService(IAvailabilityRepository repo)
        {
            _repo = repo;
        }

        /// <summary>
        ///     crea nueva disponibilidad
        /// </summary>
        /// <param name="dto"></param>
        /// <returns></returns>
        public async Task<Response> CreateAvailability(CreateAvailabilityDto dto)
        {
            if (dto.EndDate < dto.StartDate)
                throw new Exception("Invalid date range");

            var list = new List<Availability>();
           
            for (var date = dto.StartDate; date <= dto.EndDate; date = date.AddDays(1))
            {
                list.Add(new Availability
                {
                    RoomTypeId = dto.RoomTypeId,
                    Date = date,
                    AvailableRooms = dto.AvailableRooms
                });
            }

            await _repo.AddRangeAsync(list);
            return new Response { };
        }

        /// <inheritdoc/>
        public async Task<List<Availability>> GetAvailability(int roomTypeId)
        {
            return await _repo.GetByRoomType(roomTypeId);
        }
    }
}
