using Application.Interfaces;
using Domain.Models;
using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options), IApplicationDbContext
{
    public DbSet<Artist> Artists { get; set; }
    public DbSet<User> Users { get; set; }
    public DbSet<Coordinator> Coordinators { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<User>(user =>
        {
            user.ToTable("users");

            user.HasKey(u => u.UserId);

            user.Property(u => u.UserId).HasColumnName("pk_user_id");
            user.Property(u => u.FirstName).HasColumnName("name");
            user.Property(u => u.LastName).HasColumnName("surname");
            user.Property(u => u.Email).HasColumnName("email_address");
            user.Property(u => u.PhoneNumber).HasColumnName("phone_number");
            user.Property(u => u.PasswordHash).HasColumnName("password_hash");
            user.Property(u => u.Role).HasColumnName("role").HasDefaultValue("USER");
            user.Property(u => u.IsBlocked).HasColumnName("is_blocked").HasDefaultValue(false);
            user.Property(u => u.CreatedAt).HasColumnName("joined_at");

            user.HasIndex(u => u.Email).IsUnique();
        });

        modelBuilder.Entity<Coordinator>(coordinator =>
        {
            coordinator.ToTable("coordinators");
            coordinator.HasKey(c => c.UserId);
            coordinator.Property(c => c.UserId).HasColumnName("pk_user_id");

            coordinator.HasOne(c => c.User)
                .WithOne(u => u.Coordinator)
                .HasForeignKey<Coordinator>(c => c.UserId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<Artist>(artist =>
        {
            artist.ToTable("artists");
            artist.HasKey(a => a.ArtistId);

            artist.Property(a => a.ArtistId).HasColumnName("pk_artist_id");
            artist.Property(a => a.Name).HasColumnName("name").HasMaxLength(255).IsRequired();
            artist.Property(a => a.Description).HasColumnName("description");
            artist.Property(a => a.Genre).HasColumnName("genre").HasMaxLength(255);
        });
    }
    
}
