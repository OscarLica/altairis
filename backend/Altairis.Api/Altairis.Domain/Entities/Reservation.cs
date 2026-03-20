namespace Altairis.Domain.Entities
{
    public class Reservation
    {
        /// <summary>
        ///     primary key
        /// </summary>
        public int Id { get; set; }

        /// <summary>
        ///     referencia a hotel
        /// </summary>
        public int HotelId { get; set; }

        /// <summary>
        ///     referencia a tipo habitacion
        /// </summary>
        public int RoomTypeId { get; set; }

        /// <summary>
        ///     nombre de quien reserva
        /// </summary>
        public string GuestName { get; set; }

        /// <summary>
        ///     fecha-hora entrada
        /// </summary>
        public DateTime CheckIn { get; set; }

        /// <summary>
        ///     fecha-hora salida
        /// </summary>
        public DateTime CheckOut { get; set; }
    }
}
