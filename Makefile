.PHONY: migration db-update db-rollback up down reset logs

# add new migration
migration:
    @if [ -z "$(name)" ]; then echo "Error: Provide migration name"; exit 1; fi
	dotnet ef migrations add $(name) -p Infrastructure -s API

# update database
db-update:
	dotnet ef database update -p Infrastructure -s API

# undo migration
db-undo:
	dotnet ef migrations remove -p Infrastructure -s API

# docker
up:
	docker compose up -d --build

down:
	docker compose down

reset:
	docker compose down -v
	docker compose up -d --build
	@sleep 5
	dotnet ef database update -p Infrastructure -s API
	docker compose restart backend

logs:
	docker compose logs backend -f --tail 50