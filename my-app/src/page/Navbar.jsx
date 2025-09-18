import React from 'react';
import {Link} from "react-router-dom"
import "./Navbar.css";

function Navbar() {
    return (
        <nav className="navbar">
        <div  className="logo">
        <img src="/image/logo.png" alt="WeddingLogo" className="logo-img"/>
        <span>Wedding Booking</span>
        </div>
        <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/service">Service</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/admin">Managment</Link></li>
        </ul>
        </nav>
    );
};
export default Navbar;