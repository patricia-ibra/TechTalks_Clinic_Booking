# Clinic Booking API

A REST API for Dr. Rana's dental clinic in Jounieh. It stops two patients from getting the same appointment slot.

Built with Next.js 16 and TypeScript for TechTalks Session 10.

## Run it

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

The API is then at `http://localhost:3000/api/appointments`.

There is no database. The data lives in memory (`lib/appointments.ts`) and resets when the app restarts.

## Endpoints

| Method | Path | What it does | Success | Errors |
|---|---|---|---|---|
| GET | `/api/appointments` | List all appointments | 200 | |
| POST | `/api/appointments` | Book a new one | 201 | 400, 409 |
| GET | `/api/appointments/[id]` | Show one | 200 | 404 |
| PATCH | `/api/appointments/[id]` | Change the status | 200 | 400, 404, 409 |
| DELETE | `/api/appointments/[id]` | Remove it | 204 | 404 |

- **400:** a field is missing or invalid
- **404:** the ID doesn't exist
- **409:** the slot is already taken

## Examples

Book an appointment (POST body):

```json
{ "patient": "Karim", "service": "Filling", "date": "2027-01-05", "time": "11:00" }
```

Change a status (PATCH body):

```json
{ "status": "confirmed" }
```

## Booking rules

- A slot is taken when another appointment that isn't cancelled has the same date and time.
- Reviving a cancelled appointment returns 409 if someone else has taken its slot.
- `date` is written `YYYY-MM-DD` and can't be before today (Lebanon time).
- `time` is written `HH:MM`, 24-hour.
- `patient` and `service` are required, up to 100 characters each.
- The server sets `id` and `status`. New appointments start as `pending`.

## Limitations

- Only exact start times clash. Appointments have no length, so 10:00 and 10:15 are both accepted.
- A time earlier today is still accepted.
- There is no login, so anyone who can reach the API can view, change or delete bookings.