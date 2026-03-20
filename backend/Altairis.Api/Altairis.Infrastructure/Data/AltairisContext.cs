using Altairis.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace Altairis.Infrastructure.Data
{
    public class AltairisContext : DbContext
    {
        public AltairisContext(DbContextOptions<AltairisContext> options) : base(options) { }

        public DbSet<Hotel> Hotels { get; set; }
        public DbSet<RoomType> RoomTypes { get; set; }
        public DbSet<Availability> Availabilities { get; set; }
        public DbSet<Reservation> Reservations { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<Hotel>().ToTable("Hotels");
            modelBuilder.Entity<RoomType>().ToTable("RoomTypes");
            modelBuilder.Entity<Availability>().ToTable("Availabilities");
            modelBuilder.Entity<Reservation>().ToTable("Reservations");
        }
    }
}
