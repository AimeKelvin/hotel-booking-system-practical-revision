import DashboardLayout from "../layouts/DashboardLayout";
import { useState, useEffect } from "react";

export default function PageTwo() {
  const [rooms, setRooms] = useState([]);

  const [form, setForm] = useState({
    FullName: "",
    Phone: "",
    NationalID: "",
    Email: "",
    Adress: ""
  });

  const loadRooms = async () => {
    try {
      let response = await fetch("http://localhost:1000/guests");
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
      await fetch("http://localhost:1000/guests/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      loadRooms();

      setForm({
          FullName: "",
    Phone: "",
    NationalID: "",
    Email: "",
    Adress: ""
      });
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <DashboardLayout title="Rooms">
      <section className="min-h-screen p-4 sm:p-8">
        <div className="mx-auto max-w-5xl">
          
      
          <div className="mb-6">
            <h1 className="text-3xl font-semibold text-gray-900">
              Guests
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Manage Guests and their profiles.
            </p>
          </div>

   
          <div className="mb-8 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-6 text-xl font-semibold text-gray-900">
              Add a Guest
            </h2>

            <form
              onSubmit={addRoom}
              className="grid gap-4 sm:grid-cols-2"
            >
              <div>
                <label className="mb-2 block text-sm text-gray-600">
                   Full Name
                </label>

                <input
                  type="text"
                  name="FullName"
                  value={form.FullName}
                  onChange={handleChange}
                  placeholder="101"
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 outline-none focus:border-gray-400"
                />
              </div>

                  <div>
                <label className="mb-2 block text-sm text-gray-600">
                  Phone
                </label>

                <input
                  type="number"
                  name="Phone"
                  value={form.Phone}
                  onChange={handleChange}
                  placeholder="0788674999"
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 outline-none focus:border-gray-400"
                />
              </div>

                  <div>
                <label className="mb-2 block text-sm text-gray-600">
                  National ID
                </label>

                <input
                  type="number"
                  name="NationalID"
                  value={form.NationalID}
                  onChange={handleChange}
                  placeholder="073810187374"
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 outline-none focus:border-gray-400"
                />
              </div>

                <div>
  <label className="mb-2 block text-sm text-gray-600">
    Email
  </label>

  <input
    type="email"
    name="Email"
    value={form.Email}
    onChange={handleChange}
    placeholder="guestemail@gmail.com"
    className="w-full rounded-2xl border border-gray-200 px-4 py-3 outline-none focus:border-gray-400"
  />
</div>

<div>
  <label className="mb-2 block text-sm text-gray-600">
    Address
  </label>

  <input
    type="text"
    name="Adress"
    value={form.Adress}
    onChange={handleChange}
    placeholder="KK 774 Street"
    className="w-full rounded-2xl border border-gray-200 px-4 py-3 outline-none focus:border-gray-400"
  />
</div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="rounded-2xl bg-black px-6 py-3 text-sm font-medium text-white transition hover:opacity-90"
                >
                  Create Guest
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
                      Guests number
                    </th>
                    <th className="px-6 py-4 font-medium">
                      FullName
                    </th>

                    <th className="px-6 py-4 font-medium">
                      Phone
                    </th>

                    <th className="px-6 py-4 font-medium">
                      NationalID
                    </th>

                    <th className="px-6 py-4 font-medium">
                      Email
                    </th>
                      <th className="px-6 py-4 font-medium">
                      Adress
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {rooms.map((room, index) => (
                    <tr
                      key={index}
                      className="hover:bg-gray-50"
                    >

                      <td className="px-6 text-gray-600">
                        {room.GuestID}
                      </td>
                       <td className="px-6 py-4 font-semibold text-gray-900">
                        {room.FullName}
                      </td>

                      <td className="px-6 py-4 text-gray-600">
                        {room.Phone}
                      </td>

                      <td className="px-6 py-4 text-gray-600">
                        {room.NationalID}
                      </td>

                      <td className="px-6 py-4 text-gray-600">
                        {room.Email}
                      </td>

                      <td className="px-6 py-4 text-gray-600">
                        {room.Adress}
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