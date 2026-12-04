
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;
using SeminariumB.Model;

namespace SeminariumB.Model
{
    public class EventDbContext : DbContext
    {
        public EventDbContext(DbContextOptions<EventDbContext> options)
        : base(options)
        {
        }
        public DbSet<EventDB> Events { get; set; }
        //najwyraźniej do tego gówna trzeba jeszcze dodać builde rłączący sie z bazą



        /*builder do testowania API- EventDb
          W razie dodania nowego modelu- DODAĆ CONTEXT I BUILDERY*/
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            //buildery do testowania API- EventDb
            modelBuilder.Entity<EventDB>().HasData(
                new EventDB
                {
                    id = 1,
                    EventName = "Event 1",
                    EventDescription = "Description for Event 1",
                    EventLocation = "Location 1"
                },
                new EventDB
                {
                    id = 2,
                    EventName = "Event 2",
                    EventDescription = "Description for Event 2",
                    EventLocation = "Location 2"
                }
            );
         


        }
    }
}
