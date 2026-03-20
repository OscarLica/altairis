using Altairis.Application.Interface;
using Altairis.Domain.Entities;
using Altairis.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace Altairis.Infrastructure.Repositories
{
    public class RoomTypeRepository : IRoomTypeRepository
    {
        /// <summary>
        ///     contexto de base de datos
        /// </summary>
        private readonly AltairisContext _context;

        /// <summary>
        ///     constructor base, inicializa contexto
        /// </summary>
        /// <param name="context"></param>
        public RoomTypeRepository(AltairisContext context)
        {
            _context = context;
        }

        /// <inheritdoc/> 
        public async Task<RoomType> AddAsync(RoomType roomType)
        {
            _context.RoomTypes.Add(roomType);
            await _context.SaveChangesAsync();
            return roomType;
        }

        /// <inheritdoc/> 
        public async Task<List<RoomType>> GetByHotelId(int hotelId)
        {
            return await _context.RoomTypes
                .Where(r => r.HotelId == hotelId)
                .ToListAsync();
        }

        /// <inheritdoc/> 
        public async Task<RoomType> GetBylId(int id)
        {
            return await _context.RoomTypes
                .Where(r => r.Id == id)
                .FirstOrDefaultAsync() ?? new RoomType();
        }
    }
}
