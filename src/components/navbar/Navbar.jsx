import React from 'react';
import './navbar.scss';
import LockPersonIcon from '@mui/icons-material/LockPerson';

const Navbar = () => {
  return (
    <div className="navbar">
      <div className="navbarContainer">
        <div className="search">
          <input type="text" placeholder="Search..." />
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
        </div>

        <div className="items">
          <div className="item">
            <LockPersonIcon  />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;