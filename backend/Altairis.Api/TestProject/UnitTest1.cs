using Altairis.Application.Dtos;
using Altairis.Application.Interface;
using Altairis.Application.Services;
using Altairis.Domain.Entities;
using Altairis.Infrastructure.Repositories;
using Altairis.TestProject;
using Microsoft.EntityFrameworkCore;
using Moq;

namespace TestProject
{
    public class UnitTest1
    {
        [Fact]
        public async Task CreateReservationShouldSucceedWhenAvailabilityExists()
        {
            // Arrange
            var context = AltairisContextInMemory.GetDbContext();

            // Seed data
            context.Availabilities.AddRange(
                new Availability { RoomTypeId = 6, Date = DateTime.Today, AvailableRooms = 2 },
                new Availability { RoomTypeId = 1, Date = DateTime.Today.AddDays(1), AvailableRooms = 2 }
            );

            await context.SaveChangesAsync();

            var availabilityRepo = new AvailabilityRepository(context);
            var reservationRepo = new ReservationRepository(context);
            var roomTypeRepo = new RoomTypeRepository(context);

            var service = new ReservationService(
                reservationRepo,
                availabilityRepo,
                roomTypeRepo
            );

            var dto = new CreateReservationDto
            {
                RoomTypeId = 6,
                GuestName = "John",
                CheckIn = DateTime.Today,
                CheckOut = DateTime.Today.AddDays(2)
            };

            // Act
            var result = await service.CreateReservation(dto);

            // Assert
            Assert.NotNull(result);

            var updated = await context.Availabilities.ToListAsync();
            Assert.All(updated, a => Assert.Equal(1, a.AvailableRooms));
        }
        [Fact]
        public async Task CreateReservationShouldFailWhenNoAvailability()
        {
            var context = AltairisContextInMemory.GetDbContext();

            context.Availabilities.Add(
                new Availability { RoomTypeId = 1, Date = DateTime.Today, AvailableRooms = 0 }
            );

            await context.SaveChangesAsync();

            var service = new ReservationService(
                new ReservationRepository(context),
                new AvailabilityRepository(context),
                new RoomTypeRepository(context)
            );

            var dto = new CreateReservationDto
            {
                RoomTypeId = 1,
                CheckIn = DateTime.Today,
                CheckOut = DateTime.Today.AddDays(1)
            };

            await Assert.ThrowsAsync<Exception>(() => service.CreateReservation(dto));
        }

        [Fact]
        public async Task CreateReservationShouldFailWhenInvalidDates()
        {
            var service = new ReservationService(
                new Mock<IReservationRepository>().Object,
                new Mock<IAvailabilityRepository>().Object,
                new Mock<IRoomTypeRepository>().Object
            );

            var dto = new CreateReservationDto
            {
                CheckIn = DateTime.Today,
                CheckOut = DateTime.Today
            };

            await Assert.ThrowsAsync<Exception>(() => service.CreateReservation(dto));
        }
    }
}