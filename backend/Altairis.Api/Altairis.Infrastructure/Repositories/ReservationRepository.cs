using Altairis.Application.Interface;
using Altairis.Domain.Entities;
using Altairis.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace Altairis.Infrastructure.Repositories
{
    public class ReservationRepository : IReservationRepository
    {
        /// <summary>
        ///     contexto de base de datos
        /// </summary>
        private readonly AltairisContext _context;

        /// <summary>
        ///     constructir base, inciailiza contexto
        /// </summary>
        /// <param name="context"></param>
        public ReservationRepository(AltairisContext context)
        {
            _context = context;
        }

        /// <inheritdoc/> 
        public async Task<Reservation> AddAsync(Reservation reservation)
        {
            _context.Reservations.Add(reservation);
            await _context.SaveChangesAsync();
            return reservation;
        }

        /// <inheritdoc/> 
        public async Task<List<Reservation>> GetAllAsync()
        {
            return await _context.Reservations.ToListAsync();
        }
    }
}
