import DashboardLayout from "../layouts/DashboardLayout";
import { useState, useEffect } from "react";

export default function PageThree() {
  const [payments, setPayments] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [rooms, setRooms] = useState([]);

  const [form, setForm] = useState({
    BookingID: "",
    AmountPaid: "",
    PaymentDate: "",
    PaymentMethod: "Cash",
  });

  const loadPayments = async () => {
    try {
      let response = await fetch("http://localhost:1000/payments");
      let data = await response.json();
      setPayments(data);
    } catch (err) {
      console.log(err);
    }
  };

  const loadRooms = async () => {
    try {
      let response = await fetch("http://localhost:1000/rooms");
      let data = await response.json();
      setRooms(data);
    } catch (err) {
      console.log(err);
    }
  };

  const loadBookings = async () => {
    try {
      let response = await fetch("http://localhost:1000/booking");
      let data = await response.json();
      setBookings(data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadPayments();
    loadBookings();
    loadRooms();
  }, []);

  const getBookingLabel = (bookingID) => {
    const booking = bookings.find(
      (booking) => Number(booking.BookingID) === Number(bookingID)
    );

    if (!booking) {
      return `Booking ${bookingID}`;
    }

    const room = rooms.find(
      (room) => Number(room.RoomID) === Number(booking.RoomID)
    );

    return `Booking ${booking.BookingID} - Room ${
      room?.RoomNumber || booking.RoomID
    }`;
  };

  const getBookingTotalPrice = (bookingID) => {
    const booking = bookings.find(
      (booking) => Number(booking.BookingID) === Number(bookingID)
    );

    return booking ? booking.TotalPrice : 0;
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const confirmPayment = async (e) => {
    e.preventDefault();

    try {
      await fetch("http://localhost:1000/payments/confirm", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      loadPayments();

      setForm({
        BookingID: "",
        AmountPaid: "",
        PaymentDate: "",
        PaymentMethod: "Cash",
      });
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <DashboardLayout title="Payments">
      <section className="min-h-screen p-4 sm:p-8">
        <div className="mx-auto max-w-5xl">
          <div className="mb-6">
            <h1 className="text-3xl font-semibold text-gray-900">Payments</h1>

            <p className="mt-2 text-sm text-gray-500">
              Confirm and manage booking payments
            </p>
          </div>

          <div className="mb-8 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-6 text-xl font-semibold text-gray-900">
              Confirm Payment
            </h2>

            <form
              onSubmit={confirmPayment}
              className="grid gap-4 sm:grid-cols-2"
            >
              <label className="grid gap-2 text-sm font-bold text-slate-700">
                Booking
                <select
                  name="BookingID"
                  value={form.BookingID}
                  onChange={handleChange}
                  className="min-w-0 rounded-2xl border border-slate-200 px-4 py-3 outline-none"
                >
                  <option value="">Select Booking</option>

                  {bookings.map((booking) => {
                    const room = rooms.find(
                      (room) => Number(room.RoomID) === Number(booking.RoomID)
                    );

                    return (
                      <option key={booking.BookingID} value={booking.BookingID}>
                        Booking {booking.BookingID} - Room{" "}
                        {room?.RoomNumber || booking.RoomID}
                      </option>
                    );
                  })}
                </select>
              </label>

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Amount Paid
                </label>

                <input
                  type="number"
                  name="AmountPaid"
                  value={form.AmountPaid}
                  onChange={handleChange}
                  placeholder="Example: 50000"
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 outline-none focus:border-gray-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Payment Date
                </label>

                <input
                  type="date"
                  name="PaymentDate"
                  value={form.PaymentDate}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 outline-none focus:border-gray-400"
                />
              </div>

              <label className="grid gap-2 text-sm font-bold text-slate-700">
                Payment Method
                <select
                  name="PaymentMethod"
                  value={form.PaymentMethod}
                  onChange={handleChange}
                  className="min-w-0 rounded-2xl border border-slate-200 px-4 py-3 outline-none"
                >
                  <option value="Cash">Cash</option>
                  <option value="Momo Pay">Momo Pay</option>
                  <option value="Credit Card">Credit Card</option>
                </select>
              </label>

              <div className="flex items-end sm:col-span-2">
                <button
                  type="submit"
                  className="rounded-2xl bg-black px-6 py-3 text-sm font-medium text-white transition hover:opacity-90"
                >
                  Confirm Payment
                </button>
              </div>
            </form>
          </div>

          <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="bg-gray-50 text-gray-500">
                    <th className="px-6 py-4 font-medium">Number</th>
                    <th className="px-6 py-4 font-medium">Booking</th>
                    <th className="px-6 py-4 font-medium">Amount Due</th>
                    <th className="px-6 py-4 font-medium">Amount Paid</th>
                    <th className="px-6 py-4 font-medium">Payment Date</th>
                    <th className="px-6 py-4 font-medium">Method</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {payments.map((payment, index) => (
                    <tr
                      key={payment.PaymentID || index}
                      className="hover:bg-gray-50"
                    >
                      <td className="px-6 py-4 text-gray-600">{index + 1}</td>

                      <td className="px-6 py-4 font-semibold text-gray-900">
                        {getBookingLabel(payment.BookingID)}
                      </td>

                      <td className="px-6 py-4 text-gray-600">
                        {getBookingTotalPrice(payment.BookingID)} RWF
                      </td>

                      <td className="px-6 py-4 text-gray-600">
                        {payment.AmountPaid} RWF
                      </td>

                      <td className="px-6 py-4 text-gray-600">
                        {payment.PaymentDate?.split("T")[0]}
                      </td>

                      <td className="px-6 py-4 text-gray-600">
                        {payment.PaymentMethod}
                      </td>
                    </tr>
                  ))}

                  {payments.length === 0 && (
                    <tr>
                      <td
                        colSpan="6"
                        className="px-6 py-10 text-center text-gray-400"
                      >
                        No payments found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </DashboardLayout>
  );
}