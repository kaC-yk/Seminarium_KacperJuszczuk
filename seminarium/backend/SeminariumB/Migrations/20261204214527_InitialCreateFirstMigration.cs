using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace SeminariumB.Migrations;

/// <inheritdoc />
public partial class _20261204214527_InitialCreateFirstMigration : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateTable(
            name: "Events",
            columns: table => new
            {
                id = table.Column<int>(type: "int", nullable: false)
                    .Annotation("SqlServer:Identity", "1, 1"),
                EventName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                EventDescription = table.Column<string>(type: "nvarchar(max)", nullable: true),
                EventLocation = table.Column<string>(type: "nvarchar(max)", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Events", x => x.id);
            });

        migrationBuilder.InsertData(
            table: "Events",
            columns: new[] { "id", "EventDescription", "EventLocation", "EventName" },
            values: new object[,]
            {
                { 1, "Description for Event 1", "Location 1", "Event 1" },
                { 2, "Description for Event 2", "Location 2", "Event 2" }
            });
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropTable(
            name: "Events");
    }
}
