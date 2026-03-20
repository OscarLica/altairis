namespace Altairis.Application.Dtos
{
    public class CreateAvailabilityDto
    {
        /// <summary>
        ///     referencia al tipo de habitacion
        /// </summary>
        public int RoomTypeId { get; set; }

        /// <summary>
        ///     fecha de inicio
        /// </summary>

        public DateTime StartDate { get; set; }

        /// <summary>
        ///     fecha de fin
        /// </summary>

        public DateTime EndDate { get; set; }

        /// <summary>
        ///     # de habitaciones disponibles
        /// </summary>

        public int AvailableRooms { get; set; }
    }
}
