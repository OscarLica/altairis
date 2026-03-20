namespace Altairis.Application.Dtos
{
    public class CreateReservationDto
    {
        /// <summary>
        ///     referencia al tipo de habitacion
        /// </summary>
        public int RoomTypeId { get; set; }

        /// <summary>
        ///     nombre persona reserva
        /// </summary>

        public string GuestName { get; set; } = "";

        /// <summary>
        ///     fecha-hora de entrada
        /// </summary>

        public DateTime CheckIn { get; set; }

        /// <summary>
        ///     fecha-hora de salida
        /// </summary>

        public DateTime CheckOut { get; set; }
    }
}
