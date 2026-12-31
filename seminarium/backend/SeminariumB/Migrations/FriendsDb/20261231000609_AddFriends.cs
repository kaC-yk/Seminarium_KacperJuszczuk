using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace SeminariumB.Migrations.FriendsDb;

/// <inheritdoc />
public partial class _20261231000609_AddFriends : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateTable(
            name: "Friends",
            columns: table => new
            {
                id = table.Column<int>(type: "int", nullable: false)
                    .Annotation("SqlServer:Identity", "1, 1"),
                FriendName = table.Column<string>(type: "nvarchar(max)", nullable: true),
                IsFriend = table.Column<bool>(type: "bit", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Friends", x => x.id);
            });

        migrationBuilder.InsertData(
            table: "Friends",
            columns: new[] { "id", "FriendName", "IsFriend" },
            values: new object[,]
            {
                { 1, "Event 1", true },
                { 2, "Event 2", false }
            });
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropTable(
            name: "Friends");
    }
}
