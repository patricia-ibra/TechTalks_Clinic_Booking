export type Status = "pending" | "confirmed" | "cancelled";

export type Appointment = {
  id: number;
  patient: string;
  service: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM, 24-hour
  status: Status;
};

export type NewAppointment = Pick<Appointment, "patient" | "service" | "date" | "time">;

// In-memory data: it resets when the app restarts.
// It is kept on globalThis so the API and the page share one copy.
const globalStore = globalThis as unknown as {
  clinic?: { appointments: Appointment[]; nextId: number };
};

const clinic = (globalStore.clinic ??= {
  appointments: [
    {
      id: 1,
      patient: "Maya Haddad",
      service: "Cleaning",
      date: "2027-01-05",
      time: "10:00",
      status: "pending",
    },
    {
      id: 2,
      patient: "Sarah Hassan",
      service: "Whitening",
      date: "2027-02-07",
      time: "11:00",
      status: "pending",
    },
  ],
  nextId: 3,
});

export const appointments = clinic.appointments;

const VISIT_MINUTES = 30;

function toMinutes(time: string): number {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

// A slot is taken if a booking that isn't cancelled, on the same date,
// starts less than 30 minutes before or after this one.
export function isSlotTaken(date: string, time: string): boolean {
  return appointments.some(
    (a) =>
      a.date === date &&
      a.status !== "cancelled" &&
      Math.abs(toMinutes(a.time) - toMinutes(time)) < VISIT_MINUTES,
  );
}

export function addAppointment(data: NewAppointment): Appointment {
  const appointment: Appointment = { id: clinic.nextId++, ...data, status: "pending" };
  appointments.push(appointment);
  return appointment;
}