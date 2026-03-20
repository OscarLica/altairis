using Altairis.Application.Interface;
using Altairis.Domain.Entities;
using Altairis.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace Altairis.Infrastructure.Repositories
{
    public class AvailabilityRepository : IAvailabilityRepository
    {
        /// <summary>
        /// contexto de base de datos
        /// </summary>
        private readonly AltairisContext _context;

        /// <summary>
        ///     constructir base, inciailiza contexto
        /// </summary>
        /// <param name="context"></param>
        public AvailabilityRepository(AltairisContext context)
        {
            _context = context;
        }

        /// <inheritdoc/> 
        public async Task AddRangeAsync(List<Availability> availability)
        {
            await _context.Availabilities.AddRangeAsync(availability);
            await _context.SaveChangesAsync();
        }

        /// <inheritdoc/> 
        public async Task<List<Availability>> GetByRoomType(int roomTypeId)
        {
            return await _context.Availabilities
                .Where(a => a.RoomTypeId == roomTypeId)
                .OrderBy(a => a.Date)
                .ToListAsync();
        }

        /// <inheritdoc/> 
        public async Task<List<Availability>> GetRange(int roomTypeId, DateTime start, DateTime end)
        {
            return await _context.Availabilities
                .Where(a => a.RoomTypeId == roomTypeId &&
                            a.Date >= start &&
                            a.Date <= end)
                .ToListAsync();
        }
        /// <inheritdoc/> 
        public async Task UpdateRange(List<Availability> availability)
        {
            _context.Availabilities.UpdateRange(availability);
            await _context.SaveChangesAsync();
        }
    }
}
