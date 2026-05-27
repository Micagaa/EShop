using Microsoft.EntityFrameworkCore;
using EShop.API.Models;

namespace EShop.API.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Product> Products { get; set; }
    public DbSet<User> Users { get; set; }
    public DbSet<Order> Orders { get; set; }
    public DbSet<OrderItem> OrderItems { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<User>()
            .HasIndex(u => u.Email)
            .IsUnique();

        modelBuilder.Entity<Order>()
            .HasMany(o => o.Items)
            .WithOne(i => i.Order)
            .HasForeignKey(i => i.OrderId);

        modelBuilder.Entity<OrderItem>()
            .HasOne(i => i.Product)
            .WithMany()
            .HasForeignKey(i => i.ProductId);

        modelBuilder.Entity<Product>().HasData(
            new Product { Id = 1, Name = "Laptop", Description = "Moćan laptop za svakodnevni rad", Price = 999.99m, Category = "Elektronika", Stock = 15, ImageUrl = "" },
            new Product { Id = 2, Name = "Bežični miš", Description = "Ergonomski bežični miš", Price = 29.99m, Category = "Periferija", Stock = 50, ImageUrl = "" },
            new Product { Id = 3, Name = "Tastatura", Description = "Mehanička tastatura sa RGB osvetljenjem", Price = 59.99m, Category = "Periferija", Stock = 35, ImageUrl = "" },
            new Product { Id = 4, Name = "Monitor 27\"", Description = "4K IPS monitor za profesionalce", Price = 349.99m, Category = "Elektronika", Stock = 10, ImageUrl = "" },
            new Product { Id = 5, Name = "USB Hub", Description = "7-portni USB 3.0 hub", Price = 19.99m, Category = "Periferija", Stock = 100, ImageUrl = "" },
            new Product { Id = 6, Name = "Slušalice", Description = "Bluetooth slušalice sa noise cancellingom", Price = 79.99m, Category = "Audio", Stock = 25, ImageUrl = "" }
        );
    }
}