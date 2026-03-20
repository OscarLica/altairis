using Altairis.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace Altairis.TestProject
{
    internal static class AltairisContextInMemory
    {
        public static AltairisContext GetDbContext()
        {
            var options = new DbContextOptionsBuilder<AltairisContext>()
                .UseInMemoryDatabase(databaseName: Guid.NewGuid().ToString())
                .Options;

            return new AltairisContext(options);
        }
    }
}
