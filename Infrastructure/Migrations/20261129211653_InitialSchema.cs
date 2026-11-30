using System;
using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

namespace Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class InitialSchema : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AlterColumn<string>(
                name: "surname",
                table: "users",
                type: "character varying(255)",
                maxLength: 255,
                nullable: false,
                oldClrType: typeof(string),
                oldType: "text");

            migrationBuilder.AlterColumn<string>(
                name: "name",
                table: "users",
                type: "character varying(255)",
                maxLength: 255,
                nullable: false,
                oldClrType: typeof(string),
                oldType: "text");

            migrationBuilder.AlterColumn<string>(
                name: "email_address",
                table: "users",
                type: "character varying(255)",
                maxLength: 255,
                nullable: false,
                oldClrType: typeof(string),
                oldType: "text");

            migrationBuilder.AddColumn<bool>(
                name: "is_blocked",
                table: "users",
                type: "boolean",
                nullable: false,
                defaultValue: false);

            migrationBuilder.AlterColumn<string>(
                name: "name",
                table: "artists",
                type: "character varying(255)",
                maxLength: 255,
                nullable: false,
                oldClrType: typeof(string),
                oldType: "varchar(255)",
                oldMaxLength: 255);

            migrationBuilder.AlterColumn<string>(
                name: "genre",
                table: "artists",
                type: "character varying(255)",
                maxLength: 255,
                nullable: true,
                oldClrType: typeof(string),
                oldType: "varchar(255)",
                oldMaxLength: 255,
                oldNullable: true);

            migrationBuilder.CreateTable(
                name: "coordinators",
                columns: table => new
                {
                    pk_user_id = table.Column<Guid>(type: "uuid", nullable: false),
                    organization_name = table.Column<string>(type: "character varying(255)", maxLength: 255, nullable: false),
                    nip = table.Column<string>(type: "character varying(10)", maxLength: 10, nullable: false),
                    bank_account_number = table.Column<string>(type: "character varying(34)", maxLength: 34, nullable: false),
                    is_verified = table.Column<bool>(type: "boolean", nullable: false, defaultValue: false),
                    verified_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_coordinators", x => x.pk_user_id);
                    table.ForeignKey(
                        name: "FK_coordinators_users_pk_user_id",
                        column: x => x.pk_user_id,
                        principalTable: "users",
                        principalColumn: "pk_user_id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "event_venues",
                columns: table => new
                {
                    pk_event_venue_id = table.Column<Guid>(type: "uuid", nullable: false),
                    name = table.Column<string>(type: "character varying(255)", maxLength: 255, nullable: false),
                    city = table.Column<string>(type: "character varying(255)", maxLength: 255, nullable: false),
                    address = table.Column<string>(type: "character varying(255)", maxLength: 255, nullable: false),
                    capacity = table.Column<int>(type: "integer", nullable: false),
                    is_active = table.Column<bool>(type: "boolean", nullable: false, defaultValue: true),
                    description = table.Column<string>(type: "text", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_event_venues", x => x.pk_event_venue_id);
                });

            migrationBuilder.CreateTable(
                name: "orders",
                columns: table => new
                {
                    pk_order_id = table.Column<Guid>(type: "uuid", nullable: false),
                    fk_client_id = table.Column<Guid>(type: "uuid", nullable: false),
                    total_price = table.Column<decimal>(type: "numeric(10,2)", precision: 10, scale: 2, nullable: false),
                    fee = table.Column<decimal>(type: "numeric(10,2)", precision: 10, scale: 2, nullable: false),
                    status = table.Column<string>(type: "text", nullable: false),
                    expires_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    created_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    paid_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_orders", x => x.pk_order_id);
                    table.ForeignKey(
                        name: "FK_orders_users_fk_client_id",
                        column: x => x.fk_client_id,
                        principalTable: "users",
                        principalColumn: "pk_user_id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "user_logs",
                columns: table => new
                {
                    pk_log_id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    fk_user_id = table.Column<Guid>(type: "uuid", nullable: false),
                    action = table.Column<string>(type: "character varying(255)", maxLength: 255, nullable: false),
                    description = table.Column<string>(type: "text", nullable: true),
                    created_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_user_logs", x => x.pk_log_id);
                    table.ForeignKey(
                        name: "FK_user_logs_users_fk_user_id",
                        column: x => x.fk_user_id,
                        principalTable: "users",
                        principalColumn: "pk_user_id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "events",
                columns: table => new
                {
                    pk_event_id = table.Column<Guid>(type: "uuid", nullable: false),
                    fk_venue_id = table.Column<Guid>(type: "uuid", nullable: false),
                    fk_coordinator_id = table.Column<Guid>(type: "uuid", nullable: false),
                    title = table.Column<string>(type: "character varying(255)", maxLength: 255, nullable: false),
                    category = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                    description = table.Column<string>(type: "text", nullable: true),
                    start_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    end_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    status = table.Column<string>(type: "text", nullable: false),
                    created_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_events", x => x.pk_event_id);
                    table.CheckConstraint("CK_events_end_after_start", "end_at > start_at");
                    table.ForeignKey(
                        name: "FK_events_coordinators_fk_coordinator_id",
                        column: x => x.fk_coordinator_id,
                        principalTable: "coordinators",
                        principalColumn: "pk_user_id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_events_event_venues_fk_venue_id",
                        column: x => x.fk_venue_id,
                        principalTable: "event_venues",
                        principalColumn: "pk_event_venue_id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "venue_zones",
                columns: table => new
                {
                    pk_zone_id = table.Column<Guid>(type: "uuid", nullable: false),
                    fk_event_venue_id = table.Column<Guid>(type: "uuid", nullable: false),
                    zone_name = table.Column<string>(type: "character varying(255)", maxLength: 255, nullable: false),
                    capacity = table.Column<int>(type: "integer", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_venue_zones", x => x.pk_zone_id);
                    table.ForeignKey(
                        name: "FK_venue_zones_event_venues_fk_event_venue_id",
                        column: x => x.fk_event_venue_id,
                        principalTable: "event_venues",
                        principalColumn: "pk_event_venue_id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "order_history",
                columns: table => new
                {
                    pk_order_history_id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    fk_order_id = table.Column<Guid>(type: "uuid", nullable: false),
                    action = table.Column<string>(type: "character varying(255)", maxLength: 255, nullable: false),
                    description = table.Column<string>(type: "text", nullable: true),
                    created_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    from_status = table.Column<string>(type: "text", nullable: false),
                    to_status = table.Column<string>(type: "text", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_order_history", x => x.pk_order_history_id);
                    table.ForeignKey(
                        name: "FK_order_history_orders_fk_order_id",
                        column: x => x.fk_order_id,
                        principalTable: "orders",
                        principalColumn: "pk_order_id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "payments",
                columns: table => new
                {
                    pk_payment_id = table.Column<Guid>(type: "uuid", nullable: false),
                    fk_order_id = table.Column<Guid>(type: "uuid", nullable: false),
                    provider = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                    provider_payment_id = table.Column<string>(type: "character varying(255)", maxLength: 255, nullable: false),
                    payment_method = table.Column<string>(type: "text", nullable: false),
                    amount = table.Column<decimal>(type: "numeric(10,2)", precision: 10, scale: 2, nullable: false),
                    currency = table.Column<string>(type: "character varying(3)", maxLength: 3, nullable: false, defaultValue: "PLN"),
                    status = table.Column<string>(type: "text", nullable: false),
                    created_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    completed_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_payments", x => x.pk_payment_id);
                    table.ForeignKey(
                        name: "FK_payments_orders_fk_order_id",
                        column: x => x.fk_order_id,
                        principalTable: "orders",
                        principalColumn: "pk_order_id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "event_artists",
                columns: table => new
                {
                    pk_fk_event_id = table.Column<Guid>(type: "uuid", nullable: false),
                    pk_fk_artist_id = table.Column<Guid>(type: "uuid", nullable: false),
                    performance_order = table.Column<int>(type: "integer", nullable: false),
                    is_headliner = table.Column<bool>(type: "boolean", nullable: false, defaultValue: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_event_artists", x => new { x.pk_fk_event_id, x.pk_fk_artist_id });
                    table.ForeignKey(
                        name: "FK_event_artists_artists_pk_fk_artist_id",
                        column: x => x.pk_fk_artist_id,
                        principalTable: "artists",
                        principalColumn: "pk_artist_id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_event_artists_events_pk_fk_event_id",
                        column: x => x.pk_fk_event_id,
                        principalTable: "events",
                        principalColumn: "pk_event_id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "event_logs",
                columns: table => new
                {
                    pk_log_id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    fk_event_id = table.Column<Guid>(type: "uuid", nullable: false),
                    fk_user_id = table.Column<Guid>(type: "uuid", nullable: false),
                    action = table.Column<string>(type: "character varying(255)", maxLength: 255, nullable: false),
                    description = table.Column<string>(type: "text", nullable: true),
                    created_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_event_logs", x => x.pk_log_id);
                    table.ForeignKey(
                        name: "FK_event_logs_events_fk_event_id",
                        column: x => x.fk_event_id,
                        principalTable: "events",
                        principalColumn: "pk_event_id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_event_logs_users_fk_user_id",
                        column: x => x.fk_user_id,
                        principalTable: "users",
                        principalColumn: "pk_user_id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "gate_tokens",
                columns: table => new
                {
                    pk_gate_token_id = table.Column<Guid>(type: "uuid", nullable: false),
                    fk_event_id = table.Column<Guid>(type: "uuid", nullable: false),
                    token = table.Column<string>(type: "character varying(255)", maxLength: 255, nullable: false),
                    created_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    expire_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_gate_tokens", x => x.pk_gate_token_id);
                    table.ForeignKey(
                        name: "FK_gate_tokens_events_fk_event_id",
                        column: x => x.fk_event_id,
                        principalTable: "events",
                        principalColumn: "pk_event_id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "ticket_pools",
                columns: table => new
                {
                    pk_ticket_pool_id = table.Column<Guid>(type: "uuid", nullable: false),
                    fk_event_id = table.Column<Guid>(type: "uuid", nullable: false),
                    pool_name = table.Column<string>(type: "character varying(255)", maxLength: 255, nullable: false),
                    price = table.Column<decimal>(type: "numeric(10,2)", precision: 10, scale: 2, nullable: false),
                    max_tickets_number = table.Column<int>(type: "integer", nullable: false),
                    sales_start_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    sales_end_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ticket_pools", x => x.pk_ticket_pool_id);
                    table.CheckConstraint("CK_ticket_pools_max_tickets_positive", "max_tickets_number > 0");
                    table.CheckConstraint("CK_ticket_pools_price_non_negative", "price >= 0");
                    table.CheckConstraint("CK_ticket_pools_sales_dates", "sales_end_at > sales_start_at");
                    table.ForeignKey(
                        name: "FK_ticket_pools_events_fk_event_id",
                        column: x => x.fk_event_id,
                        principalTable: "events",
                        principalColumn: "pk_event_id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "cancelled_payments",
                columns: table => new
                {
                    pk_cancelled_payment_id = table.Column<Guid>(type: "uuid", nullable: false),
                    fk_payment_id = table.Column<Guid>(type: "uuid", nullable: false),
                    reason = table.Column<string>(type: "text", nullable: true),
                    cancelled_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_cancelled_payments", x => x.pk_cancelled_payment_id);
                    table.ForeignKey(
                        name: "FK_cancelled_payments_payments_fk_payment_id",
                        column: x => x.fk_payment_id,
                        principalTable: "payments",
                        principalColumn: "pk_payment_id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "order_items",
                columns: table => new
                {
                    pk_order_item_id = table.Column<Guid>(type: "uuid", nullable: false),
                    fk_order_id = table.Column<Guid>(type: "uuid", nullable: false),
                    fk_ticket_pool_id = table.Column<Guid>(type: "uuid", nullable: false),
                    quantity = table.Column<int>(type: "integer", nullable: false),
                    unit_price = table.Column<decimal>(type: "numeric(10,2)", precision: 10, scale: 2, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_order_items", x => x.pk_order_item_id);
                    table.CheckConstraint("CK_order_items_quantity_positive", "quantity > 0");
                    table.ForeignKey(
                        name: "FK_order_items_orders_fk_order_id",
                        column: x => x.fk_order_id,
                        principalTable: "orders",
                        principalColumn: "pk_order_id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_order_items_ticket_pools_fk_ticket_pool_id",
                        column: x => x.fk_ticket_pool_id,
                        principalTable: "ticket_pools",
                        principalColumn: "pk_ticket_pool_id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "tickets",
                columns: table => new
                {
                    pk_ticket_id = table.Column<Guid>(type: "uuid", nullable: false),
                    fk_order_id = table.Column<Guid>(type: "uuid", nullable: false),
                    fk_ticket_pool_id = table.Column<Guid>(type: "uuid", nullable: false),
                    token = table.Column<Guid>(type: "uuid", nullable: false),
                    scanned_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    status = table.Column<string>(type: "text", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_tickets", x => x.pk_ticket_id);
                    table.ForeignKey(
                        name: "FK_tickets_orders_fk_order_id",
                        column: x => x.fk_order_id,
                        principalTable: "orders",
                        principalColumn: "pk_order_id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_tickets_ticket_pools_fk_ticket_pool_id",
                        column: x => x.fk_ticket_pool_id,
                        principalTable: "ticket_pools",
                        principalColumn: "pk_ticket_pool_id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "ticket_logs",
                columns: table => new
                {
                    pk_log_id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    fk_ticket_id = table.Column<Guid>(type: "uuid", nullable: false),
                    fk_order_id = table.Column<Guid>(type: "uuid", nullable: false),
                    action = table.Column<string>(type: "character varying(255)", maxLength: 255, nullable: false),
                    description = table.Column<string>(type: "text", nullable: true),
                    created_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ticket_logs", x => x.pk_log_id);
                    table.ForeignKey(
                        name: "FK_ticket_logs_orders_fk_order_id",
                        column: x => x.fk_order_id,
                        principalTable: "orders",
                        principalColumn: "pk_order_id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_ticket_logs_tickets_fk_ticket_id",
                        column: x => x.fk_ticket_id,
                        principalTable: "tickets",
                        principalColumn: "pk_ticket_id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_cancelled_payments_fk_payment_id",
                table: "cancelled_payments",
                column: "fk_payment_id",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_coordinators_nip",
                table: "coordinators",
                column: "nip",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_event_artists_pk_fk_artist_id",
                table: "event_artists",
                column: "pk_fk_artist_id");

            migrationBuilder.CreateIndex(
                name: "IX_event_logs_fk_event_id",
                table: "event_logs",
                column: "fk_event_id");

            migrationBuilder.CreateIndex(
                name: "IX_event_logs_fk_user_id",
                table: "event_logs",
                column: "fk_user_id");

            migrationBuilder.CreateIndex(
                name: "IX_events_fk_coordinator_id",
                table: "events",
                column: "fk_coordinator_id");

            migrationBuilder.CreateIndex(
                name: "IX_events_fk_venue_id",
                table: "events",
                column: "fk_venue_id");

            migrationBuilder.CreateIndex(
                name: "IX_gate_tokens_fk_event_id",
                table: "gate_tokens",
                column: "fk_event_id");

            migrationBuilder.CreateIndex(
                name: "IX_gate_tokens_token",
                table: "gate_tokens",
                column: "token",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_order_history_fk_order_id",
                table: "order_history",
                column: "fk_order_id");

            migrationBuilder.CreateIndex(
                name: "IX_order_items_fk_order_id",
                table: "order_items",
                column: "fk_order_id");

            migrationBuilder.CreateIndex(
                name: "IX_order_items_fk_ticket_pool_id",
                table: "order_items",
                column: "fk_ticket_pool_id");

            migrationBuilder.CreateIndex(
                name: "IX_orders_fk_client_id",
                table: "orders",
                column: "fk_client_id");

            migrationBuilder.CreateIndex(
                name: "IX_payments_fk_order_id",
                table: "payments",
                column: "fk_order_id");

            migrationBuilder.CreateIndex(
                name: "IX_ticket_logs_fk_order_id",
                table: "ticket_logs",
                column: "fk_order_id");

            migrationBuilder.CreateIndex(
                name: "IX_ticket_logs_fk_ticket_id",
                table: "ticket_logs",
                column: "fk_ticket_id");

            migrationBuilder.CreateIndex(
                name: "IX_ticket_pools_fk_event_id",
                table: "ticket_pools",
                column: "fk_event_id");

            migrationBuilder.CreateIndex(
                name: "IX_tickets_fk_order_id",
                table: "tickets",
                column: "fk_order_id");

            migrationBuilder.CreateIndex(
                name: "IX_tickets_fk_ticket_pool_id",
                table: "tickets",
                column: "fk_ticket_pool_id");

            migrationBuilder.CreateIndex(
                name: "IX_tickets_token",
                table: "tickets",
                column: "token",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_user_logs_fk_user_id",
                table: "user_logs",
                column: "fk_user_id");

            migrationBuilder.CreateIndex(
                name: "IX_venue_zones_fk_event_venue_id",
                table: "venue_zones",
                column: "fk_event_venue_id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "cancelled_payments");

            migrationBuilder.DropTable(
                name: "event_artists");

            migrationBuilder.DropTable(
                name: "event_logs");

            migrationBuilder.DropTable(
                name: "gate_tokens");

            migrationBuilder.DropTable(
                name: "order_history");

            migrationBuilder.DropTable(
                name: "order_items");

            migrationBuilder.DropTable(
                name: "ticket_logs");

            migrationBuilder.DropTable(
                name: "user_logs");

            migrationBuilder.DropTable(
                name: "venue_zones");

            migrationBuilder.DropTable(
                name: "payments");

            migrationBuilder.DropTable(
                name: "tickets");

            migrationBuilder.DropTable(
                name: "orders");

            migrationBuilder.DropTable(
                name: "ticket_pools");

            migrationBuilder.DropTable(
                name: "events");

            migrationBuilder.DropTable(
                name: "coordinators");

            migrationBuilder.DropTable(
                name: "event_venues");

            migrationBuilder.DropColumn(
                name: "is_blocked",
                table: "users");

            migrationBuilder.AlterColumn<string>(
                name: "surname",
                table: "users",
                type: "text",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "character varying(255)",
                oldMaxLength: 255);

            migrationBuilder.AlterColumn<string>(
                name: "name",
                table: "users",
                type: "text",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "character varying(255)",
                oldMaxLength: 255);

            migrationBuilder.AlterColumn<string>(
                name: "email_address",
                table: "users",
                type: "text",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "character varying(255)",
                oldMaxLength: 255);

            migrationBuilder.AlterColumn<string>(
                name: "name",
                table: "artists",
                type: "varchar(255)",
                maxLength: 255,
                nullable: false,
                oldClrType: typeof(string),
                oldType: "character varying(255)",
                oldMaxLength: 255);

            migrationBuilder.AlterColumn<string>(
                name: "genre",
                table: "artists",
                type: "varchar(255)",
                maxLength: 255,
                nullable: true,
                oldClrType: typeof(string),
                oldType: "character varying(255)",
                oldMaxLength: 255,
                oldNullable: true);
        }
    }
}
