import { useState } from "react";
import Button from "./ui/Button";
import { useNavigate } from "react-router-dom";

export default function BookingForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    time: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    //save to local storage (mock backend)
    const bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    //
    const newBooking = {
      id: `bk_ ${Date.now()}`,
      ...formData,
      createdAt: new Date().toLocaleString(),
      status: "completed",
    };

    bookings.push(newBooking);
    
    localStorage.setItem("bookings", JSON.stringify(bookings));

    // Redirect to success page
    navigate("/success")
  };

  const services = [
    "Classic Haircut",
    "Haircut + Beard Trim",
    "Beard Trim Only",
    "Kids Haircut",
  ];

  const times = [
    "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
    "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM",
    "6:00 PM", "7:00 PM", "8:00 PM", "9:00 PM",
  ];

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-md space-y-4"
    >
      <h2 className="text-2xl text-primary font-semibold text-center mb-4">Book Your Appointment</h2>

      {/* Name */}
      <div>
        <label className="block text-sm font-medium mb-1">Full Name</label>
        <input 
          type="text"
          name="name"
          value={formData.name} 
          onChange={handleChange}
          required
          placeholder="Enter your name"
          className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-accent outline-none"
        />
      </div>

      {/* Phone */}
      <div>
        <label className="block text-sm font-medium mb-1">Phone Number</label>
        <input 
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          required
          placeholder="Digits Only"
          className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-accent outline-none"
        />
      </div>

      {/* Service */}
      <div>
        <label className="block text-sm font-medium mb-1">Select Service</label>
        <select 
          name="service"
          value={formData.service}
          onChange={handleChange}
          required
          className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-accent outline-none"
        >
          <option value="">-- Choose a option --</option>
          {services.map((service) => (
            <option key={service} value={service}>
              {service}
            </option>
          ))}
        </select>
      </div>

      {/* Date */}
      <div>
        <label className="block text-sm font-medium mb-1">Select Date</label>
        <input 
          type="date" 
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
          min={new Date().toISOString().split("T")[0]}
          className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-accent outline-none"
        />
      </div>

      {/* Time */}
      <div>
        <label className="block text-sm font-medium mb-1">Select Time</label>
        <select 
          name="time"
          value={formData.time}
          onChange={handleChange}
          required
          className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-accent outline-none"
        >
          <option value="">-- Choose time --</option>
          {times.map((time) => (
            <option key={time} value={time}>
              {time}
            </option>
          ))}
        </select>
      </div>

      {/* Submit */}
      <Button type="submit" className="mt-4">
        Confirm Booking
      </Button>
    </form>
  );
}