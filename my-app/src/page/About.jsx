import React from 'react';
import './About.css';
function About() {
  return(
    <div className="about-page">
    <h1>About Us</h1>
    <p>Welcome to <strong>Wedding Booking System</strong>!
       We are  here to make your wedding planning simple, enjoyable, and stress free.
       Our platform allows couple to catering various service like venues, catering, photography, decoration, and more all- in love place. </p>
        
       <div className="about-section">
       <h2>Our Mission</h2>
       <p>To provide an easy-to-use online wedding booking system where couples can choose, customize, and book wedding services at affordable prices.</p>
       </div>

       <div className="about-section">
       <h2>Why Choose Us</h2>
       <ul>
       <li>Wide range of wedding services</li>
       <li>Affordable and transparent pricing</li>
       <li>Easy booking abd secure payment</li>
       <li>Customer support and available anytime</li>
       </ul>
       </div>
       
       <div className="about-section">
       <h2>Our Team</h2>
       <p>We are a passionate team of wedding planners, designers, and developers dedicated to make your special day unforgettable.</p>

       </div>
    </div>
  );
};
export default About;