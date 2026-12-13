# migrations

To create new migration:
```bash
dotnet ef migrations add <migration-name> --project Infrastructure --startup-project Api
```

To update database
```bash
dotnet ef database update --project Infrastructure --startup-project API
```

# development seed data

Test events are added automatically when the backend starts in Development
and there are no events in the database.

First run (empty database), from the repository root:
```bash
docker compose up -d --build
dotnet ef database update --project Infrastructure --startup-project API
docker compose restart backend
```

To reload the data after changing `DevelopmentDataSeeder.cs`, clear the database first.
**This permanently deletes all data in your local database:**
```bash
docker compose down -v
```
Then repeat the steps above.



## checking if it works

Wait about 30 seconds after the restart, then open the addresses below in a browser
or use the requests in `API/Server.http`.
Replace the words in CAPITALS with values from `DevelopmentDataSeeder.cs`.

| What | Address | Expected result |
|---|---|---|
| list | `http://localhost:3000/api/events` | upcoming published events, no past events or drafts |
| sorting | `http://localhost:3000/api/events?sort=desc` | the latest date first |
| paging | `http://localhost:3000/api/events?page=1&pageSize=2` | 2 events, `page=2` shows the next ones |
| city | `http://localhost:3000/api/events?city=CITY` | only events in this city |
| category | `http://localhost:3000/api/events?category=CATEGORY` | only events in this category |
| search | `http://localhost:3000/api/events?search=TEXT` | events with this text in the title or artist name |
| no results | `http://localhost:3000/api/events?search=xyz123` | empty list, `"totalCount":0` |
| filters | `http://localhost:3000/api/events/filters` | available cities and categories |
| details | `http://localhost:3000/api/events/EVENT_ID` | venue, artists and ticket pools |

Copy `EVENT_ID` from the `eventId` field on the list.
Parameters can be combined with `&`, e.g. `?city=CITY&sort=desc`.

If the list is empty, check that the migrations were applied and restart the backend.
If the page does not open, check the logs:
```bash
docker compose logs backend --tail 30
```