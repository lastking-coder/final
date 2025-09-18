import React from "react";
import './Home.css';
function Home(){
    return (
      <div className="Homepage">
      <section className="hero">
        <h1>Welcome to Our Wedding Booking System</h1>
        <p>Plan your dream wedding easily with us. Choose services,book,and enjoy your special day!</p>
      </section>
      <section className="gallery">
        <img src="/image/dec img.jpg" alt="Weddimg Venue"/>
        <img src="/image/garden view.png" alt="Decorations"/>
        <img src="/image/hom.jpg" alt="dress"/>
        <img src="/image/ho.jpg" alt="clothes"/>
        <img src="/image/foood.png" alt="food"/>
        <img src="/image/cake.png" alt="Wedding Cake"/>
        <img src="/image/logo 2.jpg" alt="Flowers"/>
        <img src="/image/dj.png" alt="music"/>
      </section>
       
       <footer className="footer">
        <p>&copy; 2025 Wedding Booking System. Shine With Us.</p>
       </footer>
      
    </div>
    );
};
export default Home;