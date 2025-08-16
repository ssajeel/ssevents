import React from 'react';
import './Footer.css';

const Footer: React.FC = () => (
  <footer className="footer">
    <div>
      Created by <strong>Shaik Sajeel</strong> | Contact: <a href="tel:+918919853226">+91-8919853226</a>
    </div>
    <div>
      &copy; {new Date().getFullYear()} All rights reserved.
    </div>
  </footer>
);

export default Footer;