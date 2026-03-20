namespace Altairis.Domain.Entities
{
    public class Hotel
    {
        /// <summary>
        ///     primary key
        /// </summary>
        public int Id { get; set; }

        /// <summary>
        ///     nombre hotel
        /// </summary>
        public string Name { get; set; }

        /// <summary>
        ///     ciudad ubicacion
        /// </summary>
        public string City { get; set; }

        /// <summary>
        ///     pais ubicacion
        /// </summary>
        public string Country { get; set; }
    }
}
