namespace Altairis.Application.Dtos
{
    public class CreateRoomTypeDto
    {
        /// <summary>
        ///     referencia al hotel
        /// </summary>
        public int HotelId { get; set; }

        /// <summary>
        ///     nombre del tipo de habitacion
        /// </summary>

        public string Name { get; set; } = string.Empty;

        /// <summary>
        ///     capacidad de personas
        /// </summary>

        public int Capacity { get; set; }
    }
}
