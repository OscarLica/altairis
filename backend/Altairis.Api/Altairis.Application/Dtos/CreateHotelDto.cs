namespace Altairis.Application.Dtos
{
    public class CreateHotelDto
    {
        /// <summary>
        ///     id de entidad hotel
        /// </summary>
        public int Id { get; set; }

        /// <summary>
        ///     nombre del hotel
        /// </summary>
        public string Name { get; set; }

        /// <summary>
        ///     pais ubicacion
        /// </summary>
        public string Country { get; set; }

        /// <summary>
        ///     ciudad ubicacion
        /// </summary>
        public string City { get; set; }
    }
}
