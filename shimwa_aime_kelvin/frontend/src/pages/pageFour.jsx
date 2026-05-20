import DashboardLayout from "../layouts/DashboardLayout";
import { useState, useEffect } from "react";

export default function PageFour() {
  const [rooms, setRooms] = useState([]);
  const [guests, setGuests] = useState([]);
  const [bookings, setBookings] = useState([]);

  const [form, setForm] = useState({
    GuestID: "",
    RoomID: "",
    CheckInDate: "",
    CheckOutDate: "",
  });

  const loadGuests = async () => {
    try {
      let response = await fetch("http://localhost:1000/guests");
      let data = await response.json();
      setGuests(data);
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
    loadRooms();
    loadGuests();
    loadBookings();
  }, []);

  const getGuestName = (guestID) => {
    const guest = guests.find(
      (guest) => Number(guest.GuestID) === Number(guestID)
    );

    return guest ? guest.FullName : "Unknown Guest";
  };

  const getRoomNumber = (roomID) => {
    const room = rooms.find((room) => Number(room.RoomID) === Number(roomID));

    return room ? room.RoomNumber : "Unknown Room";
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const addBooking = async (e) => {
    e.preventDefault();

    try {
      await fetch("http://localhost:1000/booking", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      loadBookings();

      setForm({
        GuestID: "",
        RoomID: "",
        CheckInDate: "",
        CheckOutDate: "",
      });
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <DashboardLayout title="Bookings">
      <section className="min-h-screen p-4 sm:p-8">
        <div className="mx-auto max-w-5xl">
          <div className="mb-6">
            <h1 className="text-3xl font-semibold text-gray-900">Bookings</h1>

            <p className="mt-2 text-sm text-gray-500">
              Manage your hotel bookings for guests
            </p>
          </div>

          <div className="mb-8 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-6 text-xl font-semibold text-gray-900">
              Add Booking
            </h2>

            <form onSubmit={addBooking} className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-bold text-slate-700">
                Guest
                <select
                  name="GuestID"
                  value={form.GuestID}
                  onChange={handleChange}
                  className="min-w-0 rounded-2xl border border-slate-200 px-4 py-3 outline-none"
                >
                  <option value="">Select Guest</option>

                  {guests.map((guest) => (
                    <option key={guest.GuestID} value={guest.GuestID}>
                      {guest.FullName}
                    </option>
                  ))}
                </select>
              </label>

              <label className="grid gap-2 text-sm font-bold text-slate-700">
                Room
                <select
                  name="RoomID"
                  value={form.RoomID}
                  onChange={handleChange}
                  className="min-w-0 rounded-2xl border border-slate-200 px-4 py-3 outline-none"
                >
                  <option value="">Select Room</option>

                  {rooms.map((room) => (
                    <option key={room.RoomID} value={room.RoomID}>
                      {room.RoomNumber}
                    </option>
                  ))}
                </select>
              </label>

              <div>
                <label className="mb-2 block text-sm text-gray-600">
                  Check In Date
                </label>

                <input
                  type="date"
                  name="CheckInDate"
                  value={form.CheckInDate}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 outline-none focus:border-gray-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-600">
                  Check Out Date
                </label>

                <input
                  type="date"
                  name="CheckOutDate"
                  value={form.CheckOutDate}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 outline-none focus:border-gray-400"
                />
              </div>

              <div className="flex items-end sm:col-span-2">
                <button
                  type="submit"
                  className="rounded-2xl bg-black px-6 py-3 text-sm font-medium text-white transition hover:opacity-90"
                >
                  Confirm Booking
                </button>
              </div>
            </form>
          </div>

          <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="bg-gray-50 text-gray-500">
                    <th className="px-6 py-4 font-medium">#</th>
                    <th className="px-6 py-4 font-medium">Guest Name</th>
                    <th className="px-6 py-4 font-medium">Room Number</th>
                    <th className="px-6 py-4 font-medium">Check In Date</th>
                    <th className="px-6 py-4 font-medium">Check Out Date</th>
                    <th className="px-6 py-4 font-medium">Total Price</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {bookings.map((booking, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-gray-600">{index + 1}</td>

                      <td className="px-6 py-4 font-semibold text-gray-900">
                        {getGuestName(booking.GuestID)}
                      </td>

                      <td className="px-6 py-4 text-gray-600">
                        {getRoomNumber(booking.RoomID)}
                      </td>

                      <td className="px-6 py-4 text-gray-600">
                        {booking.CheckInDate?.split("T")[0]}
                      </td>

                      <td className="px-6 py-4 text-gray-600">
                        {booking.CheckOutDate?.split("T")[0]}
                      </td>

                      <td className="px-6 py-4 text-gray-600">
                        {booking.TotalPrice}
                      </td>
                    </tr>
                  ))}

                  {bookings.length === 0 && (
                    <tr>
                      <td
                        colSpan="6"
                        className="px-6 py-10 text-center text-gray-400"
                      >
                        No bookings found.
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