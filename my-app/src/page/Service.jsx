import React, { useState } from "react";
import "./Service.css";

// function Service() {
    function Service({ bookings, setBookings }) {

    const [selectedServiceIds, setSelectedServiceIds] = useState(new Set());
    const [comment, setComment] = useState("");
    const [submittedComment, setSubmittedComment] = useState("");
    const [form, setForm] = useState({
        fullName: "",
        email: "",
        phone: "",
        date: "",
    });

    const services = [
        { id: 1, name: "Arabian Wedding", price: 34000, img: "/image/arb islam img.jpg" },
        { id: 2, name: "Asian Wedding", price: 36000, img: "/image/dec 2.jpg" },
        { id: 3, name: "Western Wedding", price: 70000, img: "/image/home img.jpg" },
        { id: 4, name: "African Wedding", price: 32000, img: "/image/adh.jpg" },
        { id: 5, name: "African Style", price: 12000, img: "/image/af bride.jpg" },
        { id: 6, name: "Western Style", price: 18000, img: "/image/bride 5.png" },
        { id: 7, name: "Asian Style", price: 10000, img: "/image/home img 2.jpg" },
        { id: 8, name: "Eastern Style", price: 23600, img: "/image/bride 6.png" },
        { id: 9, name: "African Style", price: 12080, img: "/image/groom 5.png" },
        { id: 10, name: "Asian Style", price: 64000, img: "/image/ind 2.jpg" },
        { id: 11, name: "Western style", price: 18900, img: "/image/groom 6.png" },
        { id: 12, name: "Arabian Style", price: 12000, img: "/image/arb img.jpg" },
        { id: 13, name: "Hall Venue", price: 20000, img: "/image/dec 3.jpg" },
        { id: 14, name: "Hall Venue", price: 20000, img: "/image/dec 4.jpg" },
        { id: 15, name: "Garden View", price: 29000, img: "/image/view dec.png" },
        { id: 16, name: "Ocean View", price: 55000, img: "/image/ocean dec 3.jpg" },
        { id: 17, name: "Garden View", price: 2000, img: "/image/garden dec.jpg" },
        { id: 18, name: "Ocean View", price: 2000, img: "/image/ocean dec 5.jpg" },
        { id: 19, name: "Ocean View", price: 27000, img: "/image/ocean dec 2.jpg" },
        { id: 20, name: "Ocean View", price: 3000, img: "/image/ocean dec.jpg" },
        { id: 21, name: "Sea Food", price: 89890, img: "/image/foood.png" },
        { id: 22, name: "Bites and SoftDrinks", price: 36540, img: "/image/home img food.jpg" },
        { id: 23, name: "Food", price: 3000, img: "/image/food.jpg" },
        { id: 24, name: "Buffet", price: 41000, img: "/image/food 1.jpg" },
        { id: 25, name: "strawberry flavor", price: 7000, img: "/image/cake 1.jpg" },
        { id: 26, name: "Vannila flavor", price: 77000, img: "/image/cake 2.jpg" },
        { id: 27, name: "Fruit Flavor", price: 75000, img: "/image/cake.png" },
        { id: 28, name: " Chocolate Flavor", price: 71500, img: "/image/choco.png" },
        { id: 29, name: "DJ & Music", price: 1200, img: "/image/dj.png" },
        { id: 30, name: "DJ & Music", price: 1200, img: "/image/dj 3.jpg" },
        { id: 31, name: "Instrument", price: 1200, img: "/image/instru.jpg" },
        { id: 32, name: "Live Show", price: 1200, img: "/image/muc.jpg" },
    ];

    const toggleService = (id) => {
        const newSet = new Set(selectedServiceIds);
        if (newSet.has(id)) {
            newSet.delete(id);
        } else {
            newSet.add(id);
        }
        setSelectedServiceIds(newSet);
    };

    const totalPrice = services
        .filter((service) => selectedServiceIds.has(service.id))
        .reduce((acc, s) => acc + s.price, 0);

    const handleSubmitComment = (e) => {
        e.preventDefault();
        setSubmittedComment(comment);
        setComment("");
    };

    const handleFormChange = (e) => {
        const { name, value } = e.target;
        setForm((prevForm) => ({
            ...prevForm,
            [name]: value,
        }));
    };
const handleBookingSubmit = async (e) => {
  e.preventDefault();

  if (selectedServiceIds.size === 0) {
    alert("Please select at least one service.");
    return;
  }

  const { fullName, email, phone, date } = form;

  if (!fullName || !email) {
    alert("Please fill in your full name and email.");
    return;
  }

  try {
    // 1. Check if customer exists by email
    let customerId = null;
    let res = await fetch(`http://127.0.0.1:8000/api/customers/?email=${encodeURIComponent(email)}`);
    if (!res.ok) throw new Error("Failed to search customer");
    const customersData = await res.json();

    if (customersData.length > 0) {
      // Customer exists
      customerId = customersData[0].id;
    } else {
      // Customer doesn't exist, create one
      res = await fetch("http://127.0.0.1:8000/api/customers/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: fullName,
          email: email,
          phone_number: phone,
        }),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error("Error creating customer: " + JSON.stringify(err));
      }
      const newCustomer = await res.json();
      customerId = newCustomer.id;
    }

    // 2. Create bookings for each selected service
    const selectedServices = services.filter(service => selectedServiceIds.has(service.id));
    const createdBookings = [];

    for (const service of selectedServices) {
      res = await fetch("http://127.0.0.1:8000/api/bookings/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: customerId,
          product: service.id,
          status: "Pending",
        }),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error("Error creating booking: " + JSON.stringify(err));
      }
      const booking = await res.json();
      createdBookings.push(booking);
    }

    // 3. Update React state with new bookings
    setBookings(prev => [...prev, ...createdBookings]);

    // 4. Reset form and selections
    setForm({ fullName: "", email: "", phone: "", date: "" });
    setSelectedServiceIds(new Set());

    alert("Booking(s) submitted successfully!");
  } catch (error) {
    console.error("Booking submission failed:", error);
    alert("Booking submission failed: " + error.message);
  }
};



    return (
        <div className="service-page">
            <h1 className="title">Choose Your Dream Wedding Services</h1>

            <div className="service-grid">
                {services.map((service) => (
                    <div
                        key={service.id}
                        className={`service-card ${selectedServiceIds.has(service.id) ? "selected" : ""}`}
                    >
                        <img src={service.img} alt={service.name} />
                        <div style={{ marginTop: "10px" }}>
                            <input
                                type="checkbox"
                                checked={selectedServiceIds.has(service.id)}
                                onChange={() => toggleService(service.id)}
                                id={`checkbox-${service.id}`}
                            />
                            <label htmlFor={`checkbox-${service.id}`}> Select</label>
                        </div>
                        <h3>{service.name}</h3>
                        <p>${service.price}</p>
                    </div>
                ))}
            </div>

            <h2>Total: ${totalPrice}</h2>

            <div className="booking-form">
                <h2>Booking Form</h2>
                <form onSubmit={handleBookingSubmit}>
                    <input
                        type="text"
                        name="fullName"
                        placeholder="Full Name"
                        value={form.fullName}
                        onChange={handleFormChange}
                        style={{ marginRight: 8 }}
                    />
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={handleFormChange}
                        style={{ marginRight: 8 }}
                    />
                    <input
                        type="tel"
                        name="phone"
                        placeholder="Phone Number"
                        value={form.phone}
                        onChange={handleFormChange}
                        style={{ marginRight: 8 }}
                    />
                    <input
                        type="date"
                        name="date"
                        value={form.date}
                        onChange={handleFormChange}
                        style={{ marginRight: 8 }}
                        required
                    />
                    <button type="submit">Submit Booking</button>
                </form>
            </div>

            <div className="comment-section">
                <h2>Leave a Comment</h2>
                <form onSubmit={handleSubmitComment}>
                    <textarea
                        placeholder="Write your comment..."
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                    ></textarea>
                    <button type="submit">Submit Comment</button>
                </form>

                {submittedComment && (
                    <div className="submitted-comment">
                        <h3>Your Comment:</h3>
                        <p>{submittedComment}</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Service;