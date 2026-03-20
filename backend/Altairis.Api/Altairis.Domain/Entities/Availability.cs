namespace Altairis.Domain.Entities
{
    public class Availability
    {
        /// <summary>
        ///     primary key
        /// </summary>
        public int Id { get; set; }

        /// <summary>
        ///     referencia tipo habitacion
        /// </summary>
        public int RoomTypeId { get; set; }

        /// <summary>
        ///     fecha de disponibilidad
        /// </summary>
        public DateTime Date { get; set; }

        /// <summary>
        ///     numero de cuartos disponibles
        /// </summary>
        public int AvailableRooms { get; set; }
    }
}
