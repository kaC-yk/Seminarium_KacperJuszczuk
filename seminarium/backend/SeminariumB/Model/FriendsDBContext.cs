using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;
using SeminariumB.Model;
namespace SeminariumB.Model
{
    public class FriendsDbContext : DbContext
    {
        public FriendsDbContext(DbContextOptions<EventDbContext> options)
      : base(options)
        {
        }
        public DbSet<EventDB> Friends { get; set; }
    
     protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            //buildery do testowania API- EventDb
            modelBuilder.Entity<Friends>().HasData(
                new Friends
                {
                    id = 1,
                    FriendName = "Event 1",
                    IsFriend = true
                },
                new Friends
                {
                    id = 2,
                    FriendName = "Event 2",
                    IsFriend = false
                }
            );



        }
    }
}
