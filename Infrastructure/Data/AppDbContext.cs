using Application.Interfaces;
using Domain.Enums;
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
    public DbSet<TicketPool> TicketPools { get; set; }
    public DbSet<Order> Orders { get; set; }
    public DbSet<OrderItem> OrderItems { get; set; }
    public DbSet<Ticket> Tickets { get; set; }
    public DbSet<Payment> Payments { get; set; }
    public DbSet<CancelledPayment> CancelledPayments { get; set; }
    public DbSet<GateToken> GateTokens { get; set; }
    public DbSet<UserLog> UserLogs { get; set; }
    public DbSet<EventLog> EventLogs { get; set; }
    public DbSet<TicketLog> TicketLogs { get; set; }
    public DbSet<OrderHistory> OrderHistory { get; set; }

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
            user.Property(u => u.PasswordHash).HasColumnName("password_hash").IsRequired();
            user.Property(u => u.Role).HasColumnName("role").HasConversion<string>().HasDefaultValue(UserRole.Client);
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
            venue.Property(v => v.Description).HasColumnName("description");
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

        modelBuilder.Entity<TicketPool>(pool =>
        {
            pool.ToTable("ticket_pools", t =>
            {
                t.HasCheckConstraint("CK_ticket_pools_sales_dates", "sales_end_at > sales_start_at");
                t.HasCheckConstraint("CK_ticket_pools_price_non_negative", "price >= 0");
                t.HasCheckConstraint("CK_ticket_pools_max_tickets_positive", "max_tickets_number > 0");
            });
            pool.HasKey(p => p.TicketPoolId);

            pool.Property(p => p.TicketPoolId).HasColumnName("pk_ticket_pool_id");
            pool.Property(p => p.EventId).HasColumnName("fk_event_id");
            pool.Property(p => p.PoolName).HasColumnName("pool_name").HasMaxLength(255).IsRequired();
            pool.Property(p => p.Price).HasColumnName("price").HasPrecision(10, 2);
            pool.Property(p => p.MaxTicketsNumber).HasColumnName("max_tickets_number");
            pool.Property(p => p.SalesStartAt).HasColumnName("sales_start_at");
            pool.Property(p => p.SalesEndAt).HasColumnName("sales_end_at");

            pool.HasOne(p => p.Event)
                .WithMany(e => e.TicketPools)
                .HasForeignKey(p => p.EventId)
                .OnDelete(DeleteBehavior.Cascade);
        });
        modelBuilder.Entity<Order>(order =>
        {
            order.ToTable("orders");
            order.HasKey(o => o.OrderId);

            order.Property(o => o.OrderId).HasColumnName("pk_order_id");
            order.Property(o => o.ClientId).HasColumnName("fk_client_id");
            order.Property(o => o.TotalPrice).HasColumnName("total_price").HasPrecision(10, 2);
            order.Property(o => o.Fee).HasColumnName("fee").HasPrecision(10, 2);
            order.Property(o => o.Status).HasColumnName("status").HasConversion<string>();
            order.Property(o => o.ExpiresAt).HasColumnName("expires_at");
            order.Property(o => o.CreatedAt).HasColumnName("created_at");
            order.Property(o => o.PaidAt).HasColumnName("paid_at");

            order.HasOne(o => o.Client)
                .WithMany(u => u.Orders)
                .HasForeignKey(o => o.ClientId)
                .OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<OrderItem>(item =>
        {
            item.ToTable("order_items", t => t.HasCheckConstraint("CK_order_items_quantity_positive", "quantity > 0"));
            item.HasKey(i => i.OrderItemId);

            item.Property(i => i.OrderItemId).HasColumnName("pk_order_item_id");
            item.Property(i => i.OrderId).HasColumnName("fk_order_id");
            item.Property(i => i.TicketPoolId).HasColumnName("fk_ticket_pool_id");
            item.Property(i => i.Quantity).HasColumnName("quantity");
            item.Property(i => i.UnitPrice).HasColumnName("unit_price").HasPrecision(10, 2);

            item.HasOne(i => i.Order)
                .WithMany(o => o.OrderItems)
                .HasForeignKey(i => i.OrderId)
                .OnDelete(DeleteBehavior.Cascade);

            item.HasOne(i => i.TicketPool)
                .WithMany(p => p.OrderItems)
                .HasForeignKey(i => i.TicketPoolId)
                .OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<Ticket>(ticket =>
        {
            ticket.ToTable("tickets");
            ticket.HasKey(t => t.TicketId);

            ticket.Property(t => t.TicketId).HasColumnName("pk_ticket_id");
            ticket.Property(t => t.OrderId).HasColumnName("fk_order_id");
            ticket.Property(t => t.TicketPoolId).HasColumnName("fk_ticket_pool_id");
            ticket.Property(t => t.Token).HasColumnName("token");
            ticket.Property(t => t.ScannedAt).HasColumnName("scanned_at");
            ticket.Property(t => t.Status).HasColumnName("status").HasConversion<string>();

            ticket.HasIndex(t => t.Token).IsUnique();

            ticket.HasOne(t => t.Order)
                .WithMany(o => o.Tickets)
                .HasForeignKey(t => t.OrderId)
                .OnDelete(DeleteBehavior.Cascade);

            ticket.HasOne(t => t.TicketPool)
                .WithMany(p => p.Tickets)
                .HasForeignKey(t => t.TicketPoolId)
                .OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<Payment>(payment =>
        {
            payment.ToTable("payments");
            payment.HasKey(p => p.PaymentId);

            payment.Property(p => p.PaymentId).HasColumnName("pk_payment_id");
            payment.Property(p => p.OrderId).HasColumnName("fk_order_id");
            payment.Property(p => p.Provider).HasColumnName("provider").HasMaxLength(100).IsRequired();
            payment.Property(p => p.ProviderPaymentId).HasColumnName("provider_payment_id").HasMaxLength(255)
                .IsRequired();
            payment.Property(p => p.PaymentMethod).HasColumnName("payment_method").HasConversion<string>();
            payment.Property(p => p.Amount).HasColumnName("amount").HasPrecision(10, 2);
            payment.Property(p => p.Currency).HasColumnName("currency").HasMaxLength(3).HasDefaultValue("PLN")
                .IsRequired();
            payment.Property(p => p.Status).HasColumnName("status").HasConversion<string>();
            payment.Property(p => p.CreatedAt).HasColumnName("created_at");
            payment.Property(p => p.CompletedAt).HasColumnName("completed_at");

            payment.HasOne(p => p.Order)
                .WithMany(o => o.Payments)
                .HasForeignKey(p => p.OrderId)
                .OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<CancelledPayment>(cp =>
        {
            cp.ToTable("cancelled_payments");
            cp.HasKey(c => c.CancelledPaymentId);

            cp.Property(c => c.CancelledPaymentId).HasColumnName("pk_cancelled_payment_id");
            cp.Property(c => c.PaymentId).HasColumnName("fk_payment_id");
            cp.Property(c => c.Reason).HasColumnName("reason");
            cp.Property(c => c.CancelledAt).HasColumnName("cancelled_at");

            cp.HasIndex(c => c.PaymentId).IsUnique();

            cp.HasOne(c => c.Payment)
                .WithOne(p => p.CancelledPayment)
                .HasForeignKey<CancelledPayment>(c => c.PaymentId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<GateToken>(gt =>
        {
            gt.ToTable("gate_tokens");
            gt.HasKey(g => g.GateTokenId);

            gt.Property(g => g.GateTokenId).HasColumnName("pk_gate_token_id");
            gt.Property(g => g.EventId).HasColumnName("fk_event_id");
            gt.Property(g => g.Token).HasColumnName("token").HasMaxLength(255).IsRequired();
            gt.Property(g => g.CreatedAt).HasColumnName("created_at");
            gt.Property(g => g.ExpireAt).HasColumnName("expire_at");

            gt.HasIndex(g => g.Token).IsUnique();

            gt.HasOne(g => g.Event)
                .WithMany(e => e.GateTokens)
                .HasForeignKey(g => g.EventId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<UserLog>(log =>
        {
            log.ToTable("user_logs");
            log.HasKey(l => l.LogId);

            log.Property(l => l.LogId).HasColumnName("pk_log_id");
            log.Property(l => l.UserId).HasColumnName("fk_user_id");
            log.Property(l => l.Action).HasColumnName("action").HasMaxLength(255).IsRequired();
            log.Property(l => l.Description).HasColumnName("description");
            log.Property(l => l.CreatedAt).HasColumnName("created_at");

            log.HasOne(l => l.User)
                .WithMany(u => u.UserLogs)
                .HasForeignKey(l => l.UserId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<EventLog>(log =>
        {
            log.ToTable("event_logs");
            log.HasKey(l => l.LogId);

            log.Property(l => l.LogId).HasColumnName("pk_log_id");
            log.Property(l => l.EventId).HasColumnName("fk_event_id");
            log.Property(l => l.UserId).HasColumnName("fk_user_id");
            log.Property(l => l.Action).HasColumnName("action").HasMaxLength(255).IsRequired();
            log.Property(l => l.Description).HasColumnName("description");
            log.Property(l => l.CreatedAt).HasColumnName("created_at");

            log.HasOne(l => l.Event)
                .WithMany(e => e.EventLogs)
                .HasForeignKey(l => l.EventId)
                .OnDelete(DeleteBehavior.Cascade);

            log.HasOne(l => l.User)
                .WithMany(u => u.EventLogs)
                .HasForeignKey(l => l.UserId)
                .OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<TicketLog>(log =>
        {
            log.ToTable("ticket_logs");
            log.HasKey(l => l.LogId);

            log.Property(l => l.LogId).HasColumnName("pk_log_id");
            log.Property(l => l.TicketId).HasColumnName("fk_ticket_id");
            log.Property(l => l.OrderId).HasColumnName("fk_order_id");
            log.Property(l => l.Action).HasColumnName("action").HasMaxLength(255).IsRequired();
            log.Property(l => l.Description).HasColumnName("description");
            log.Property(l => l.CreatedAt).HasColumnName("created_at");

            log.HasOne(l => l.Ticket)
                .WithMany(t => t.TicketLogs)
                .HasForeignKey(l => l.TicketId)
                .OnDelete(DeleteBehavior.Cascade);

            log.HasOne(l => l.Order)
                .WithMany(o => o.TicketLogs)
                .HasForeignKey(l => l.OrderId)
                .OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<OrderHistory>(oh =>
        {
            oh.ToTable("order_history");
            oh.HasKey(h => h.OrderHistoryId);

            oh.Property(h => h.OrderHistoryId).HasColumnName("pk_order_history_id");
            oh.Property(h => h.OrderId).HasColumnName("fk_order_id");
            oh.Property(h => h.Action).HasColumnName("action").HasMaxLength(255).IsRequired();
            oh.Property(h => h.Description).HasColumnName("description");
            oh.Property(h => h.CreatedAt).HasColumnName("created_at");
            oh.Property(h => h.FromStatus).HasColumnName("from_status").HasConversion<string>();
            oh.Property(h => h.ToStatus).HasColumnName("to_status").HasConversion<string>();

            oh.HasOne(h => h.Order)
                .WithMany(o => o.OrderHistories)
                .HasForeignKey(h => h.OrderId)
                .OnDelete(DeleteBehavior.Cascade);
        });
    }
}