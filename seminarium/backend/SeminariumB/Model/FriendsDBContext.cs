using Microsoft.EntityFrameworkCore;

namespace SeminariumB.Model
{
    public class FriendsDbContext : DbContext
    {
        public FriendsDbContext(DbContextOptions<FriendsDbContext> options)
            : base(options)
        {
        }

        public DbSet<Friends> Friends { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Friends>().HasData(
                new Friends { id = 1, FriendName = "Event 1", IsFriend = true },
                new Friends { id = 2, FriendName = "Event 2", IsFriend = false }
            );
        }
    }
}
