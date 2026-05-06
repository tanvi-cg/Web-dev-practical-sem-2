import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav style={{ padding: '15px 20px', backgroundColor: '#ffffff', color: '#333', borderBottom: '1px solid #eaeaea', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
      <ul style={{ listStyleType: 'none', margin: 0, padding: 0, display: 'flex', gap: '20px' }}>
        <li>
          <Link to="/" style={{ color: '#333', textDecoration: 'none', fontSize: '18px', fontWeight: '500' }}>Home</Link>
        </li>
        <li>
          <Link to="/about" style={{ color: '#333', textDecoration: 'none', fontSize: '18px', fontWeight: '500' }}>About</Link>
        </li>
        <li>
          <Link to="/contact" style={{ color: '#333', textDecoration: 'none', fontSize: '18px', fontWeight: '500' }}>Contact</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
