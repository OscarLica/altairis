namespace Altairis.Domain.Entities
{
    public class RoomType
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
        ///     nombre tipo habitacion
        /// </summary>
        public string Name { get; set; }

        /// <summary>
        ///     capaciadad en personas
        /// </summary>
        public int Capacity { get; set; }
    }
}
