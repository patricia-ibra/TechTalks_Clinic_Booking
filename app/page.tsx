import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-xl flex-col items-center justify-center gap-6 p-8 text-center">
      <h1 className="text-3xl font-bold">Dr. Rana&apos;s Dental Clinic</h1>
      <p>Appointment bookings in one place, with no double bookings.</p>
      <Link
        href="/appointments"
        className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700"
      >
        View appointments
      </Link>
    </main>
  );
}