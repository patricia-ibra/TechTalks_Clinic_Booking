import { Suspense } from "react";
import { connection } from "next/server";
import { appointments } from "@/lib/appointments";

export default function AppointmentsPage() {
  return (
    <main className="mx-auto w-full max-w-3xl p-8">
      <h1 className="mb-6 text-2xl font-bold">Appointments</h1>
      <Suspense fallback={<p>Loading...</p>}>
        <AppointmentList />
      </Suspense>
    </main>
  );
}

async function AppointmentList() {
  // Wait for a real visit, so the list isn't frozen at build time.
  await connection();

  if (appointments.length === 0) return <p>No appointments yet.</p>;

  // Copy before sorting, so the stored list keeps its order.
  const sorted = [...appointments].sort((a, b) =>
    `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`),
  );

  return (
    <table className="w-full text-left">
      <thead>
        <tr className="border-b">
          <th className="py-2">Date</th>
          <th>Time</th>
          <th>Patient</th>
          <th>Service</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {sorted.map((a) => (
          <tr key={a.id} className="border-b">
            <td className="py-2">{a.date}</td>
            <td>{a.time}</td>
            <td>{a.patient}</td>
            <td>{a.service}</td>
            <td>{a.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}