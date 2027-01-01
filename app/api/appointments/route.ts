import { addAppointment, appointments, isSlotTaken } from "@/lib/appointments";

export async function GET() {
  return Response.json(appointments);
}

export async function POST(request: Request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return error("Body must be valid JSON", 400);
  }

  // Every field must be a string with something in it.
  const fields = ["patient", "service", "date", "time"] as const;
  for (const field of fields) {
    const value = body?.[field];
    if (typeof value !== "string" || value.trim() === "") {
      return error(`Missing field: ${field}`, 400);
    }
  }

  const patient: string = body.patient.trim();
  const service: string = body.service.trim();
  const date: string = body.date;
  const time: string = body.time;

  // One exact format, so the same slot can't be written two ways.
  if (!isValidDate(date)) {
    return error("date must be a real date written as YYYY-MM-DD", 400);
  }
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) {
    return error("time must be written as HH:MM (24-hour)", 400);
  }

  // The current date and time in Lebanon, written like our fields so they compare as text.
  const [today, now] = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Beirut",
    dateStyle: "short",
    timeStyle: "short",
  })
    .format(new Date())
    .split(" ");

  if (date < today || (date === today && time < now)) {
    return error("date and time can't be in the past", 400);
  }

  if (patient.length > 100 || service.length > 100) {
    return error("patient and service must be 100 characters or fewer", 400);
  }

  if (isSlotTaken(date, time)) {
    return error("That slot is already taken", 409);
  }

  const appointment = addAppointment({ patient, service, date, time });
  return Response.json(appointment, { status: 201 });
}

function error(message: string, status: number) {
  return Response.json({ error: message }, { status });
}

function isValidDate(date: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  // JavaScript turns 2027-02-30 into 2 March, so check the date survives unchanged.
  const parsed = new Date(`${date}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(date);
}