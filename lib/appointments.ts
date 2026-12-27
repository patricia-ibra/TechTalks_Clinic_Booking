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
export const appointments: Appointment[] = [
  {
    id: 1,
    patient: "Maya Haddad",
    service: "Cleaning",
    date: "2027-01-05",
    time: "10:00",
    status: "pending",
  },
];

let nextId = 2;

// A slot is taken if a booking that isn't cancelled has the same date and time.
export function isSlotTaken(date: string, time: string): boolean {
  return appointments.some(
    (a) => a.date === date && a.time === time && a.status !== "cancelled",
  );
}

export function addAppointment(data: NewAppointment): Appointment {
  const appointment: Appointment = { id: nextId++, ...data, status: "pending" };
  appointments.push(appointment);
  return appointment;
}