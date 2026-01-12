import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbra = () => {
  return (
    <nav className="nav-wrapper">
      <div className="logo-section">
        <h1 className="logo-text">Logo</h1>
      </div>
      <div className="nav-links">
        {/* NavLink automatically adds an 'active' class when clicked */}
        <NavLink to={'/'} className={({ isActive }) => isActive ? 'link active' : 'link'}>
          Home
        </NavLink>
        <NavLink to={'/about'} className={({ isActive }) => isActive ? 'link active' : 'link'}>
          About
        </NavLink>
        <NavLink to={'/contact'} className={({ isActive }) => isActive ? 'link active' : 'link'}>
          Contact
        </NavLink>
      </div>
    </nav>
  )
}

export default Navbra