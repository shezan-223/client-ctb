import React from 'react';


import Logo from './Logo';
import { Link } from 'react-router';



const Dashboard = () => {
  return (
    <div className="navbar lg:container lg:mx-auto  sticky top-0 z-50    bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">Products</Link></li>
            <Link to="/add-product">Add Product</Link>
            <li><Link to="/about">About</Link></li>

          </ul>
        </div>
        <button className="btn btn-ghost text-xl">
          <Logo></Logo>
        </button>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li><Link to="/">Home</Link></li>
            <li><Link to="/products">Products</Link></li>
            <Link to="/add-product">Add Product</Link>
            <li><Link to="/about">About</Link></li>
        </ul>
      </div>
      <div className="navbar-end">
        <label className="input">
          <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
          <input type="search" required placeholder="Search" />
        </label>
      </div>
    </div>
  );
};

export default Dashboard;