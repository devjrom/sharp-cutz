import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";

export default function Dashboard() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    // Fetch bookings from local storage
    const storedBookings = JSON.parse(localStorage.getItem("bookings")) || [];
    setBookings(storedBookings.reverse());

  }, []);

  //delete booking
  const deleteBooking = (id) => {
    const updatedBookings = bookings.filter((b) => b.id !== id);
    setBookings(updatedBookings);
    localStorage.setItem("bookings", JSON.stringify(updatedBookings));
  };  

  return (
    <section className="py-20 bg-background">
      <MainLayout>
        
        <div className="p-6 max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold mb-6">Customer Bookings</h1>

          <div className="bg-white shadow-lg rounded-lg overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-gray-100 border-b">
                <tr>
                  <th className="p-3">ID</th>
                  <th className="p-3">Name</th>
                  <th className="p-3">Phone</th>
                  <th className="p-3">Service</th>
                  <th className="p-3">Date</th>
                  <th className="p-3">Time</th>
                  <th className="p-3">CreatedAt</th>
                  <th className="p-3 text-center">Action</th>
                </tr>
              </thead>

              <tbody>
                {bookings.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="text-center p-5 text-gray-500">
                      No bookings yet.
                    </td>
                  </tr>
                ) : (
                  bookings.map((b) => (
                    <tr className={`border-b hover:bg-gray-100 $`}
                    >
                      <td className="p-3 text-sm text-gray-700">{b.id}</td>
                      <td className="p-3">{b.name}</td>
                      <td className="p-3">{b.phone}</td>
                      <td className="p-3">{b.service}</td>
                      <td className="p-3">{b.date}</td>
                      <td className="p-3">{b.time}</td>
                      <td className="p-3 text-sm">{b.createdAt}</td>

                      <td className="p-3 text-center">
                        <button onClick={() => deleteBooking(b.id)}
                            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                          >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </MainLayout>
    </section>
  );
}
