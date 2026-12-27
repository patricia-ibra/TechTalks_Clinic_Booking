import { appointments, isSlotTaken, type Status } from "@/lib/appointments";

type Context = { params: Promise<{ id: string }> };

const statuses: Status[] = ["pending", "confirmed", "cancelled"];

export async function GET(_request: Request, { params }: Context) {
  const { id } = await params;
  const appointment = appointments.find((a) => String(a.id) === id);
  if (!appointment) return error("Appointment not found", 404);

  return Response.json(appointment);
}

export async function PATCH(request: Request, { params }: Context) {
  const { id } = await params;

  let body;
  try {
    body = await request.json();
  } catch {
    return error("Body must be valid JSON", 400);
  }

  // Look the booking up after reading the body, so it can't be deleted in between.
  const appointment = appointments.find((a) => String(a.id) === id);
  if (!appointment) return error("Appointment not found", 404);

  const status: Status = body?.status;
  if (!statuses.includes(status)) {
    return error("status must be pending, confirmed or cancelled", 400);
  }

  // A cancelled booking gave up its slot, so check it's still free before reviving it.
  const reviving = appointment.status === "cancelled" && status !== "cancelled";
  if (reviving && isSlotTaken(appointment.date, appointment.time)) {
    return error("That slot is already taken", 409);
  }

  appointment.status = status;
  return Response.json(appointment);
}

export async function DELETE(_request: Request, { params }: Context) {
  const { id } = await params;
  const index = appointments.findIndex((a) => String(a.id) === id);
  if (index === -1) return error("Appointment not found", 404);

  appointments.splice(index, 1);
  return new Response(null, { status: 204 });
}

function error(message: string, status: number) {
  return Response.json({ error: message }, { status });
}