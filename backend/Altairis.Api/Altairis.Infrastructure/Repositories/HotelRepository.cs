using Altairis.Application.Interface;
using Altairis.Domain.Entities;
using Altairis.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace Altairis.Infrastructure.Repositories
{
    public class HotelRepository : IHotelRepository
    {
        /// <summary>
        ///     contexto de base de datos
        /// </summary>
        private readonly AltairisContext _context;

        /// <summary>
        ///     constructir base, inciailiza contexto
        /// </summary>
        /// <param name="context"></param>
        public HotelRepository(AltairisContext context)
        {
            _context = context;
        }

        /// <inheritdoc/> 
        public async Task<Hotel> AddAsync(Hotel hotel)
        {
            _context.Hotels.Add(hotel);
            await _context.SaveChangesAsync();
            return hotel;
        }

        /// <inheritdoc/> 
        public async Task<List<Hotel>> GetAllAsync()
        {
            return await _context.Hotels.ToListAsync();
        }

        /// <inheritdoc/> 
        public async Task<Hotel?> GetByIdAsync(int id)
        {
            return await _context.Hotels.Where(wh => wh.Id == id).FirstOrDefaultAsync();
        }
    }
}
