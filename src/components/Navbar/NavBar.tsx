import React from 'react';
import { NavLink } from 'react-router-dom';
import './NavBar.css';
import sseventsLogo from '../../assets/ssevents.png'; // Adjust the path as necessary

const NavBar: React.FC = () => (
  <nav className="navbar">
    <div className="navbar-logo">
      <img src={sseventsLogo} alt="SSEVENTS" />
    </div>
    <NavLink to="/" className="nav-link">Home</NavLink>
    <div className="dropdown">
      <NavLink to="/category" className="dropbtn nav-link">Category</NavLink>
      <div className="dropdown-content">
        <NavLink to="/category/marriage" className="nav-link">Marriage</NavLink>
        <NavLink to="/category/birthday" className="nav-link">Birthday</NavLink>
        <NavLink to="/category/home-ceremony" className="nav-link">Home Ceremony</NavLink>
      </div>
    </div>
    <div style={{ flex: 1 }}></div>
    <NavLink to="/contact" className="nav-link">Contact</NavLink>
    <NavLink to="/admin" className="nav-link">Admin</NavLink>
  </nav>
);

export default NavBar;
