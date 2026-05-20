import DashboardLayout from "../layouts/DashboardLayout";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [payments, setPayments] = useState([]);
  const [guests, setGuests] = useState([]);

  const loadData = async () => {
    try {
      const roomsResponse = await fetch("http://localhost:1000/rooms");
      const bookingsResponse = await fetch("http://localhost:1000/booking");
      const paymentsResponse = await fetch("http://localhost:1000/payments");
      const guestsResponse = await fetch("http://localhost:1000/guests");

      const roomsData = await roomsResponse.json();
      const bookingsData = await bookingsResponse.json();
      const paymentsData = await paymentsResponse.json();
      const guestsData = await guestsResponse.json();

      setRooms(roomsData);
      setBookings(bookingsData);
      setPayments(paymentsData);
      setGuests(guestsData);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const totalRevenue = payments.reduce(
    (sum, payment) => sum + Number(payment.AmountPaid),
    0
  );

  const availableRooms = rooms.filter(
    (room) => room.Status === "Available"
  ).length;

  const occupiedRooms = rooms.filter(
    (room) => room.Status === "Occupied"
  ).length;

  const reservedRooms = rooms.filter(
    (room) => room.Status === "Reserved"
  ).length;

  const cards = [
    {
      title: "Total Guests",
      value: guests.length,
      note: "Registered hotel guests",
    },
    {
      title: "Total Bookings",
      value: bookings.length,
      note: "All hotel bookings",
    },
    {
      title: "Total Payments",
      value: payments.length,
      note: "Confirmed payments",
    },
    {
      title: "Revenue",
      value: `${totalRevenue.toLocaleString()} RWF`,
      note: "Total collected revenue",
    },
    {
      title: "Available Rooms",
      value: availableRooms,
      note: "Rooms ready for booking",
    },
    {
      title: "Occupied Rooms",
      value: occupiedRooms,
      note: "Currently occupied rooms",
    },
    {
      title: "Reserved Rooms",
      value: reservedRooms,
      note: "Upcoming reservations",
    },
  ];

  return (
    <DashboardLayout title="Dashboard">
      <section className="grid gap-6">
        {/* HERO */}
        <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
          <div className="relative p-6 sm:p-10">
            <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-slate-100 blur-3xl" />

            <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">
              Hotel Management System
            </p>

            <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl">
              Dashboard Overview
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
              Monitor hotel operations, bookings, room availability,
              guests, payments, and revenue in real time.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-3">
                <p className="text-xs font-bold uppercase text-slate-400">
                  Total Revenue
                </p>

                <p className="mt-1 text-2xl font-black text-slate-950">
                  {totalRevenue.toLocaleString()} RWF
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-3">
                <p className="text-xs font-bold uppercase text-slate-400">
                  Total Guests
                </p>

                <p className="mt-1 text-2xl font-black text-slate-950">
                  {guests.length}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-3">
                <p className="text-xs font-bold uppercase text-slate-400">
                  Active Bookings
                </p>

                <p className="mt-1 text-2xl font-black text-slate-950">
                  {bookings.length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* STATS */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {cards.map((card) => (
            <article
              key={card.title}
              className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-bold text-slate-500">
                    {card.title}
                  </p>

                  <p className="mt-4 text-4xl font-black tracking-tight text-slate-950">
                    {card.value}
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-100 p-3">
                  <div className="h-2 w-2 rounded-full bg-green-500" />
                </div>
              </div>

              <p className="mt-4 text-sm font-medium text-slate-400">
                {card.note}
              </p>
            </article>
          ))}
        </div>

        {/* RECENT BOOKINGS */}
        <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-6 py-5">
            <h2 className="text-xl font-black text-slate-950">
              Recent Bookings
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-slate-50 text-slate-500">
                  <th className="px-6 py-4 font-bold">Booking ID</th>
                  <th className="px-6 py-4 font-bold">Guest ID</th>
                  <th className="px-6 py-4 font-bold">Room ID</th>
                  <th className="px-6 py-4 font-bold">Check In</th>
                  <th className="px-6 py-4 font-bold">Check Out</th>
                  <th className="px-6 py-4 font-bold">Total Price</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {bookings.slice(0, 5).map((booking) => (
                  <tr key={booking.BookingID} className="hover:bg-slate-50">
                    <td className="px-6 py-4 font-semibold text-slate-950">
                      #{booking.BookingID}
                    </td>

                    <td className="px-6 py-4 text-slate-600">
                      {booking.GuestID}
                    </td>

                    <td className="px-6 py-4 text-slate-600">
                      {booking.RoomID}
                    </td>

                    <td className="px-6 py-4 text-slate-600">
                      {booking.CheckInDate?.split("T")[0]}
                    </td>

                    <td className="px-6 py-4 text-slate-600">
                      {booking.CheckOutDate?.split("T")[0]}
                    </td>

                    <td className="px-6 py-4 font-bold text-slate-950">
                      {booking.TotalPrice} RWF
                    </td>
                  </tr>
                ))}

                {bookings.length === 0 && (
                  <tr>
                    <td
                      colSpan="6"
                      className="px-6 py-10 text-center text-slate-400"
                    >
                      No bookings found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </DashboardLayout>
  );
}