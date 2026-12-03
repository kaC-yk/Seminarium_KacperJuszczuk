using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace SeminariumB.Model
{
    public class EventDbContext : DbContext
    {
        public EventDbContext(DbContextOptions<EventDbContext> options)
        : base(options)
        {
        }
        public DbSet<EventDB> Events { get; set; }

    }
}
