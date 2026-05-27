using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace Eshop.API.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Products",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Name = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Description = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Price = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    Category = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Stock = table.Column<int>(type: "int", nullable: false),
                    ImageUrl = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Products", x => x.Id);
                });

            migrationBuilder.InsertData(
                table: "Products",
                columns: new[] { "Id", "Category", "CreatedAt", "Description", "ImageUrl", "Name", "Price", "Stock" },
                values: new object[,]
                {
                    { 1, "Elektronika", new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "Moćan laptop za svakodnevni rad", "", "Laptop", 999.99m, 15 },
                    { 2, "Periferija", new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "Ergonomski bežični miš", "", "Bežični miš", 29.99m, 50 },
                    { 3, "Periferija", new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "Mehanička tastatura sa RGB osvetljenjem", "", "Tastatura", 59.99m, 35 },
                    { 4, "Elektronika", new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "4K IPS monitor za profesionalce", "", "Monitor 27\"", 349.99m, 10 },
                    { 5, "Periferija", new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "7-portni USB 3.0 hub", "", "USB Hub", 19.99m, 100 },
                    { 6, "Audio", new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "Bluetooth slušalice sa noise cancellingom", "", "Slušalice", 79.99m, 25 }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Products");
        }
    }
}
