namespace Altairis.Application.Dtos
{
    public class Response
    {
        /// <summary>
        ///     indicador de proceso exitoso
        /// </summary>
        public bool success { get; set; } = true;

        /// <summary>
        ///     mensaje del response
        /// </summary>
        public string message { get; set; } = "Proceso realizado exitosamente.";
    }
}
