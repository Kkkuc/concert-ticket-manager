using Domain.Enums;
using Domain.Models;
using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Data;

public static class DevelopmentDataSeeder
{
    private const string CoordinatorEmail = "organizator@test.local";
    private const string ClientEmail = "klient@test.local";

    public static async Task SeedAsync(AppDbContext context)
    {
        if (!await context.Database.CanConnectAsync()) return;
        if ((await context.Database.GetPendingMigrationsAsync()).Any()) return;
        if (await context.Events.AnyAsync()) return;
        if (await context.Users.AnyAsync(u => u.Email == CoordinatorEmail)) return;

        AddTestData(context);
        await context.SaveChangesAsync();
    }

    private static void AddTestData(AppDbContext context)
    {
        var coordinator = new Coordinator
        {
            User = CreateUser("David", "Organizator", CoordinatorEmail, UserRole.Coordinator),
            OrganizationName = "Turniej na 1000 osób",
            Nip = "0000000000",
            BankAccountNumber = "00000000000670000000000000",
            IsVerified = true,
            VerifiedAt = DateTime.UtcNow
        };
        var client = CreateUser("Kacper", "Klient", ClientEmail, UserRole.Client);

        var hall = CreateVenue("Hala Sportowa", "Lublin", "ul. Cebulna 1", 5000);
        var club = CreateVenue("Klub cebuliarz", "Warszawa", "ul. El primo 67", 400);
        var stage = CreateVenue("Scena Morska", "Gdańsk", "ul. Portowa 3", 2000);

        var rockBand = new Artist
        {
            Name = "Głośne Kible",
            Genre = "Rock",
            ImageUrl = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqI6ekmBNJRzZTf5SqA_RUpYd6kKBoZxEwKF79C7jUTNJW1ND60imdCtw&s=10"
        };
        var jazzBand = new Artist
        {
            Name = "Angry birds",
            Genre = "Jazz"
        };
        var popSinger = new Artist
        {
            Name = "Sanah",
            Genre = "Pop",
            ImageUrl = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRH1LcQcbBZC-0OUHhSSNxbH_qFDw-8-2hnCFMHUhYVmw&s"
        };
        var standing = CreatePool("Płyta", 149, 100);
        var seats = CreatePool("Trybuny", 99, 200);
        var soldOut = CreatePool("Bilet standardowy", 60, 20);

        context.Events.AddRange(
            CreateEvent("Rockowa Noc", "Rock", EventStatus.Published, 30, coordinator, hall,
                [rockBand, popSinger], [standing, seats],
                imageUrl:
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSN6dRHl0gKBOeFtzQXnTOD-SzCBZ10DrjyGPlNZjbO72wgv_Ybmd3S9OA&s=10"),
            CreateEvent("Jazz nad Wisłą", "Jazz", EventStatus.Published, 14, coordinator, club,
                [jazzBand], [CreatePool("Bilet standardowy", 80, 300)]),
            CreateEvent("Wieczór autystyczny", "Pop", EventStatus.Published, 7, coordinator, hall,
                [popSinger], [soldOut]),
            CreateEvent("Koncert na plaży", "Pop", EventStatus.Published, 90, coordinator, stage,
                [popSinger, jazzBand], [CreatePool("Bilet standardowy", 120, 1000, salesStartInDays: 20)]),

            // Tych dwóch nie powinno być na liście
            CreateEvent("Koncert miniony", "Rock", EventStatus.Published, -30, coordinator, hall,
                [rockBand], [CreatePool("Bilet standardowy", 50, 100)]),
            CreateEvent("Wersja robocza", "Rock", EventStatus.Draft, 60, coordinator, club,
                [rockBand], [CreatePool("Bilet standardowy", 70, 100)]));

        // Płyta: 100 - 10 opłaconych - 5 zablokowanych = 85 wolnych, wygasłe się nie liczą
        context.Orders.AddRange(
            CreateOrder(client, standing, 10, OrderStatus.Paid),
            CreateOrder(client, standing, 5, OrderStatus.PendingPayment, expiresInDays: 365),
            CreateOrder(client, standing, 20, OrderStatus.Expired),
            CreateOrder(client, soldOut, 20, OrderStatus.Paid));
        
        var arena = CreateVenue("Tauron Arena", "Kraków", "ul. Lema 7", 15000);
        var electronicArtist = new Artist
        {
            Name = "Basshunter PL",
            Genre = "Electronic"
        };

        var generatedEvents = Enumerable.Range(1, 70)
            .Select(i =>
            {
                var venues = new[] { hall, club, stage, arena };
                var categories = new[] { "Rock", "Jazz", "Pop", "Electronic" };
                var artistsPool = new[] { rockBand, jazzBand, popSinger, electronicArtist };

                var venue = venues[i % venues.Length];
                var category = categories[i % categories.Length];
                var artist = artistsPool[i % artistsPool.Length];
                var price = 50 + (i % 10) * 15;

                return CreateEvent(
                    title: $"{category} Festival #{i:D2}",
                    category: category,
                    status: EventStatus.Published,
                    startInDays: 5 + i * 2,
                    coordinator: coordinator,
                    venue: venue,
                    artists: [artist],
                    pools: [CreatePool("Bilet standardowy", price, 200)]);
            }).ToArray();
        context.Events.AddRange(generatedEvents);
    }

    private static User CreateUser(string firstName, string lastName, string email, UserRole role) => new()
    {
        FirstName = firstName,
        LastName = lastName,
        Email = email,
        Role = role,
        PasswordHash = string.Empty // na te konta nie da się zalogować
    };

    private static EventVenue CreateVenue(
        string name,
        string city,
        string address,
        int capacity,
        string? imageUrl = null) => new()
    {
        Name = name,
        City = city,
        Address = address,
        Capacity = capacity,
        ImageUrl = imageUrl
    };

    private static TicketPool CreatePool(string name, decimal price, int limit, int salesStartInDays = -60) => new()
    {
        PoolName = name,
        Price = price,
        MaxTicketsNumber = limit,
        SalesStartAt = DateTime.UtcNow.AddDays(salesStartInDays)
    };

    private static Event CreateEvent(
        string title,
        string category,
        EventStatus status,
        int startInDays,
        Coordinator coordinator,
        EventVenue venue,
        Artist[] artists,
        TicketPool[] pools,
        string? imageUrl = null)
    {
        var startAt = DateTime.UtcNow.AddDays(startInDays);

        foreach (var pool in pools)
        {
            pool.SalesEndAt = startAt;
        }

        return new Event
        {
            Title = title,
            Category = category,
            Description = $"Testowy opis wydarzenia: {title}.",
            Status = status,
            StartAt = startAt,
            EndAt = startAt.AddHours(3),
            ImageUrl = imageUrl,
            Coordinator = coordinator,
            EventVenue = venue,
            TicketPools = pools,
            EventArtists = artists
                .Select((artist, index) => new EventArtist
                {
                    Artist = artist,
                    PerformanceOrder = artists.Length - index,
                    IsHeadliner = index == 0
                })
                .ToList()
        };
    }

    private static Order CreateOrder(
        User client,
        TicketPool pool,
        int quantity,
        OrderStatus status,
        int expiresInDays = -1) => new()
    {
        Client = client,
        Status = status,
        TotalPrice = pool.Price * quantity,
        ExpiresAt = DateTime.UtcNow.AddDays(expiresInDays),
        PaidAt = status == OrderStatus.Paid ? DateTime.UtcNow : null,
        OrderItems = [new OrderItem { TicketPool = pool, Quantity = quantity, UnitPrice = pool.Price }]
    };
}