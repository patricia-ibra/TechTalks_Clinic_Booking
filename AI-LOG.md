# AI Log

How I used AI (Claude) to build the clinic booking API.

## My 3 best prompts

| # | Step | Prompt | Why it helped |
|---|---|---|---|
| 1 | Plan | "Here is my brief, give me a plan. No code yet" | The open rules, such as what counts as a taken slot, came up before any code |
| 2 | Build | "Build GET and POST first. Explain what you added." | A small piece I could run and understand before going further |
| 3 | Explain | "Quiz me on this code, one question at a time" | It showed me what I had not understood yet |

## One mistake AI made, and how I fixed it

**The mistake:** the first version of POST accepted a booking dated in the past. A request dated `2020-01-01` returned 201.

**How it was found:** at the "Break" step, by sending awkward requests to the API.

**The fix:** POST now compares the booking date with today's date in Lebanon and returns 400 for an earlier day.It also rejects a time that has already passed today.

**What I did: I replaced `app/api/appointments/route.ts` with the updated version that rejects past dates, then ran `npm run build` to check it.

## How my 409 check works

When a POST arrives, the API first checks that the body is valid JSON and checks each field: patient, service, date and time. If a field is missing it returns 400, and a wrongly written date or time also gives 400. Finally it checks whether the slot is already taken. If it is taken it returns 409, and if it is available it returns 201 Created.

A slot is taken if another appointment on the same date starts less than 30 minutes before or after. For example, if someone is booked on 2027-01-05 at 10:00, a request for 10:15 gets 409, but 10:30 gets 201. Cancelled bookings are ignored.

What I did : Cancelled bookings are ignored, so if the 10:00 appointment was cancelled, a new patient can book that time and gets 201.

PATCH can also return 409: if Maya's booking is cancelled and Karim takes her slot, setting hers back to `confirmed` is refused.

## What I learned from the quiz

| Topic | What I first thought | What the code does |
|---|---|---|
| `id` and `status` sent by the client | They are saved | They are ignored. The server sets both, and the status starts as `pending` |
| Deleting a booking | Its ID is used again | The counter only goes up |
| Restarting the server | New bookings stay | Only the sample booking (Maya) remains |
| `"9:00"` instead of `"09:00"` | Refused with 400 | Right. Accepting it would hide a double booking |