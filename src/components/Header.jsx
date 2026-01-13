import React from 'react'
import img from '../assets/react.svg'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <header className="bg-violet-300 text-white shadow-md">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        <div className="flex items-center gap-2">
          <img src="https://images.unsplash.com/photo-1626417359455-2377907b1141?q=80&w=1587&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="logo" className="w-10 h-10 rounded" />
          <span className="font-bold text-xl text-gray-700">Shop</span>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Search products..."
            className="border border-gray-300 px-3 py-1 rounded-md outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button className="bg-blue-500 text-white px-4 py-1 rounded-md hover:bg-blue-600">
            Search
          </button>
        </div>

        <ul className="flex gap-6 text-gray-700 font-medium">
          <li className="hover:text-blue-500">
            <Link to="/">Home</Link>
          </li>
          <li className="hover:text-blue-500">
            <Link to="/carts">Cart</Link>
          </li>
        </ul>

      </nav>
    </header>
  )
}

export default Header
