import DashboardLayout from "../layouts/DashboardLayout";
import { useState, useEffect } from "react";

export default function PageOne() {
  const [rooms, setRooms] = useState([]);

  const [form, setForm] = useState({
    RoomNumber: "",
    RoomType: "",
    PricePerNight: "",
    Status: "Available",
  });

  const loadRooms = async () => {
    try {
      let response = await fetch("http://localhost:1000/rooms");
      let data = await response.json();
      setRooms(data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadRooms();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const addRoom = async (e) => {
    e.preventDefault();

    try {
      await fetch("http://localhost:1000/rooms/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      loadRooms();

      setForm({
        RoomNumber: "",
        RoomType: "",
        PricePerNight: "",
        Status: "Available",
      });
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <DashboardLayout title="Rooms">
      <section className="min-h-screen p-4 sm:p-8">
        <div className="mx-auto max-w-5xl">
          
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-3xl font-semibold text-gray-900">
              Rooms
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Manage hotel rooms and availability.
            </p>
          </div>

          {/* Form */}
          <div className="mb-8 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-6 text-xl font-semibold text-gray-900">
              Create New Room
            </h2>

            <form
              onSubmit={addRoom}
              className="grid gap-4 sm:grid-cols-2"
            >
              <div>
                <label className="mb-2 block text-sm text-gray-600">
                  Room Number
                </label>

                <input
                  type="text"
                  name="RoomNumber"
                  value={form.RoomNumber}
                  onChange={handleChange}
                  placeholder="101"
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 outline-none focus:border-gray-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-600">
                  Room Type
                </label>

                <select
                  name="RoomType"
                  value={form.RoomType}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 outline-none focus:border-gray-400"
                >
                  <option value="">Select Type</option>
                  <option value="Single">Single</option>
                  <option value="Double">Double</option>
                  <option value="Suite">Suite</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-600">
                  Price Per Night
                </label>

                <input
                  type="number"
                  name="PricePerNight"
                  value={form.PricePerNight}
                  onChange={handleChange}
                  placeholder="50000"
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 outline-none focus:border-gray-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-600">
                  Status
                </label>

                <select
                  name="Status"
                  value={form.Status}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 outline-none focus:border-gray-400"
                >
                  <option value="Available">Available</option>
                  <option value="Occupied">Occupied</option>
                  <option value="Reserved">Reserved</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="rounded-2xl bg-black px-6 py-3 text-sm font-medium text-white transition hover:opacity-90"
                >
                  Create Room
                </button>
              </div>
            </form>
          </div>

          {/* Table */}
          <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="bg-gray-50 text-gray-500">
                    <th className="px-6 py-4 font-medium">
                      Room
                    </th>

                    <th className="px-6 py-4 font-medium">
                      Type
                    </th>

                    <th className="px-6 py-4 font-medium">
                      Price
                    </th>

                    <th className="px-6 py-4 font-medium">
                      Status
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {rooms.map((room) => (
                    <tr
                      key={room.RoomID}
                      className="hover:bg-gray-50"
                    >
                      <td className="px-6 py-4 font-semibold text-gray-900">
                        {room.RoomNumber}
                      </td>

                      <td className="px-6 py-4 text-gray-600">
                        {room.RoomType}
                      </td>

                      <td className="px-6 py-4 text-gray-600">
                        {room.PricePerNight} RWF
                      </td>

                      <td className="px-6 py-4">
  <span
    className={`rounded-full px-3 py-1 text-xs font-medium ${
      room.Status === "Available"
        ? "bg-green-100 text-green-700"
        : room.Status === "Reserved"
        ? "bg-yellow-100 text-yellow-700"
        : "bg-red-100 text-red-700"
    }`}
  >
    {room.Status}
  </span>
</td>
                    </tr>
                  ))}

                  {rooms.length === 0 && (
                    <tr>
                      <td
                        colSpan="4"
                        className="px-6 py-10 text-center text-gray-400"
                      >
                        No rooms found.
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