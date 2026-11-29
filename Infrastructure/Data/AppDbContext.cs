using Application.Interfaces;
using Domain.Models;
using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options), IApplicationDbContext
{
    public DbSet<Artist> Artists { get; set; }
    public DbSet<User> Users { get; set; }
    public DbSet<Coordinator> Coordinators { get; set; }
    public DbSet<EventVenue> Venues { get; set; }
    public DbSet<VenueZone> VenueZones { get; set; }
    public DbSet<Event> Events { get; set; }
    public DbSet<EventArtist> EventArtists { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<User>(user =>
        {
            user.ToTable("users");

            user.HasKey(u => u.UserId);

            user.Property(u => u.UserId).HasColumnName("pk_user_id");
            user.Property(u => u.FirstName).HasColumnName("name").HasMaxLength(255).IsRequired();
            user.Property(u => u.LastName).HasColumnName("surname").HasMaxLength(255).IsRequired();
            user.Property(u => u.Email).HasColumnName("email_address").HasMaxLength(255).IsRequired();
            user.Property(u => u.PhoneNumber).HasColumnName("phone_number");
            user.Property(u => u.PasswordHash).HasColumnName("password_hash").IsRequired();;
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
            coordinator.Property(c => c.OrganizationName).HasColumnName("organization_name").HasMaxLength(255)
                .IsRequired();
            coordinator.Property(c => c.Nip).HasColumnName("nip").HasMaxLength(10).IsRequired();
            coordinator.Property(c => c.BankAccountNumber).HasColumnName("bank_account_number").HasMaxLength(34)
                .IsRequired();
            coordinator.Property(c => c.IsVerified).HasColumnName("is_verified").HasDefaultValue(false);
            coordinator.Property(c => c.VerifiedAt).HasColumnName("verified_at");

            coordinator.HasIndex(c => c.Nip).IsUnique();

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

        modelBuilder.Entity<EventVenue>(venue =>
        {
            venue.ToTable("event_venues");
            venue.HasKey(v => v.EventVenueId);

            venue.Property(v => v.EventVenueId).HasColumnName("pk_event_venue_id");
            venue.Property(v => v.Name).HasColumnName("name").HasMaxLength(255).IsRequired();
            venue.Property(v => v.City).HasColumnName("city").HasMaxLength(255).IsRequired();
            venue.Property(v => v.Address).HasColumnName("address").HasMaxLength(255).IsRequired();
            venue.Property(v => v.Capacity).HasColumnName("capacity");
            venue.Property(v => v.IsActive).HasColumnName("is_active").HasDefaultValue(true);
            venue.Property(v => v.Description).HasColumnName("description").HasMaxLength(255);
        });

        modelBuilder.Entity<VenueZone>(zone =>
        {
            zone.ToTable("venue_zones");
            zone.HasKey(z => z.ZoneId);

            zone.Property(z => z.ZoneId).HasColumnName("pk_zone_id");
            zone.Property(z => z.EventVenueId).HasColumnName("fk_event_venue_id");
            zone.Property(z => z.ZoneName).HasColumnName("zone_name").HasMaxLength(255).IsRequired();
            zone.Property(z => z.Capacity).HasColumnName("capacity");

            zone.HasOne(z => z.EventVenue)
                .WithMany(v => v.VenueZones)
                .HasForeignKey(z => z.EventVenueId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<Event>(ev =>
        {
            ev.ToTable("events", t =>
                t.HasCheckConstraint("CK_events_end_after_start", "end_at > start_at"));
            ev.HasKey(e => e.EventId);

            ev.Property(e => e.EventId).HasColumnName("pk_event_id");
            ev.Property(e => e.EventVenueId).HasColumnName("fk_venue_id");
            ev.Property(e => e.CoordinatorId).HasColumnName("fk_coordinator_id");
            ev.Property(e => e.Title).HasColumnName("title").HasMaxLength(255).IsRequired();
            ev.Property(e => e.Category).HasColumnName("category").HasMaxLength(100).IsRequired();
            ev.Property(e => e.Description).HasColumnName("description");
            ev.Property(e => e.StartAt).HasColumnName("start_at");
            ev.Property(e => e.EndAt).HasColumnName("end_at");
            ev.Property(e => e.Status).HasColumnName("status").HasConversion<string>();
            ev.Property(e => e.CreatedAt).HasColumnName("created_at");

            ev.HasOne(e => e.EventVenue)
                .WithMany(v => v.Events)
                .HasForeignKey(e => e.EventVenueId)
                .OnDelete(DeleteBehavior.Restrict);

            ev.HasOne(e => e.Coordinator)
                .WithMany(c => c.Events)
                .HasForeignKey(e => e.CoordinatorId)
                .OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<EventArtist>(ea =>
        {
            ea.ToTable("event_artists");
            ea.HasKey(x => new { x.EventId, x.ArtistId });

            ea.Property(x => x.EventId).HasColumnName("pk_fk_event_id");
            ea.Property(x => x.ArtistId).HasColumnName("pk_fk_artist_id");
            ea.Property(x => x.PerformanceOrder).HasColumnName("performance_order");
            ea.Property(x => x.IsHeadliner).HasColumnName("is_headliner").HasDefaultValue(false);

            ea.HasOne(x => x.Event)
                .WithMany(e => e.EventArtists)
                .HasForeignKey(x => x.EventId)
                .OnDelete(DeleteBehavior.Cascade);

            ea.HasOne(x => x.Artist)
                .WithMany(a => a.EventArtists)
                .HasForeignKey(x => x.ArtistId)
                .OnDelete(DeleteBehavior.Cascade);
        });
    }
}