import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";

export default function Templates() {
  const [bookings, setBookings] = useState([]);
  const [availableRooms, setAvailableRooms] = useState([]);
  const [occupiedRooms, setOccupiedRooms] = useState([]);
  const [payments, setPayments] = useState([]);

  const loadReports = async () => {
    try {
      const bookingsResponse = await fetch(
        "http://localhost:1000/reports/bookings"
      );

      const availableRoomsResponse = await fetch(
        "http://localhost:1000/reports/available-rooms"
      );

      const occupiedRoomsResponse = await fetch(
        "http://localhost:1000/reports/occupied-rooms"
      );

      const paymentsResponse = await fetch(
        "http://localhost:1000/reports/daily-payments?date=2026-05-20"
      );

      const bookingsData = await bookingsResponse.json();
      const availableRoomsData = await availableRoomsResponse.json();
      const occupiedRoomsData = await occupiedRoomsResponse.json();
      const paymentsData = await paymentsResponse.json();

      setBookings(bookingsData);
      setAvailableRooms(availableRoomsData);
      setOccupiedRooms(occupiedRoomsData);
      setPayments(paymentsData);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadReports();
  }, []);

  return (
    <DashboardLayout title="Reports">
      <section className="min-h-screen space-y-8 p-4 sm:p-8">
        {/* BOOKINGS REPORT */}
        <div className="rounded-3xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-100 px-6 py-4">
            <h2 className="text-xl font-semibold text-gray-900">
              Bookings Report
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-gray-50 text-gray-500">
                  <th className="px-6 py-4">Booking ID</th>
                  <th className="px-6 py-4">Guest ID</th>
                  <th className="px-6 py-4">Room ID</th>
                  <th className="px-6 py-4">Check In</th>
                  <th className="px-6 py-4">Check Out</th>
                  <th className="px-6 py-4">Total Price</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {bookings.map((booking) => (
                  <tr key={booking.BookingID}>
                    <td className="px-6 py-4">{booking.BookingID}</td>
                    <td className="px-6 py-4">{booking.GuestID}</td>
                    <td className="px-6 py-4">{booking.RoomID}</td>
                    <td className="px-6 py-4">
                      {booking.CheckInDate?.split("T")[0]}
                    </td>
                    <td className="px-6 py-4">
                      {booking.CheckOutDate?.split("T")[0]}
                    </td>
                    <td className="px-6 py-4">{booking.TotalPrice}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* AVAILABLE ROOMS */}
        <div className="rounded-3xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-100 px-6 py-4">
            <h2 className="text-xl font-semibold text-gray-900">
              Available Rooms Report
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-gray-50 text-gray-500">
                  <th className="px-6 py-4">Room ID</th>
                  <th className="px-6 py-4">Room Number</th>
                  <th className="px-6 py-4">Room Type</th>
                  <th className="px-6 py-4">Price</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {availableRooms.map((room) => (
                  <tr key={room.RoomID}>
                    <td className="px-6 py-4">{room.RoomID}</td>
                    <td className="px-6 py-4">{room.RoomNumber}</td>
                    <td className="px-6 py-4">{room.RoomType}</td>
                    <td className="px-6 py-4">
                      {room.PricePerNight}
                    </td>
                    <td className="px-6 py-4">{room.Status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* OCCUPIED ROOMS */}
        <div className="rounded-3xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-100 px-6 py-4">
            <h2 className="text-xl font-semibold text-gray-900">
              Occupied Rooms Report
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-gray-50 text-gray-500">
                  <th className="px-6 py-4">Room ID</th>
                  <th className="px-6 py-4">Room Number</th>
                  <th className="px-6 py-4">Room Type</th>
                  <th className="px-6 py-4">Price</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {occupiedRooms.map((room) => (
                  <tr key={room.RoomID}>
                    <td className="px-6 py-4">{room.RoomID}</td>
                    <td className="px-6 py-4">{room.RoomNumber}</td>
                    <td className="px-6 py-4">{room.RoomType}</td>
                    <td className="px-6 py-4">
                      {room.PricePerNight}
                    </td>
                    <td className="px-6 py-4">{room.Status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* DAILY PAYMENTS */}
        <div className="rounded-3xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-100 px-6 py-4">
            <h2 className="text-xl font-semibold text-gray-900">
              Daily Payments Report
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-gray-50 text-gray-500">
                  <th className="px-6 py-4">Payment ID</th>
                  <th className="px-6 py-4">Booking ID</th>
                  <th className="px-6 py-4">Amount Paid</th>
                  <th className="px-6 py-4">Payment Date</th>
                  <th className="px-6 py-4">Method</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {payments.map((payment) => (
                  <tr key={payment.PaymentID}>
                    <td className="px-6 py-4">{payment.PaymentID}</td>
                    <td className="px-6 py-4">{payment.BookingID}</td>
                    <td className="px-6 py-4">{payment.AmountPaid}</td>
                    <td className="px-6 py-4">
                      {payment.PaymentDate?.split("T")[0]}
                    </td>
                    <td className="px-6 py-4">
                      {payment.PaymentMethod}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </DashboardLayout>
  );
}