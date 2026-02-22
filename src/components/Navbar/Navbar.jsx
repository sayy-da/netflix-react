import React, { useContext } from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'
import { context } from '../../App'
import { useNavigate } from 'react-router-dom'

const Navbar = () => {
  const navigate = useNavigate()
  const { name, setAuth } = useContext(context)
  const signout = () => {
    setAuth(false)
    navigate('/login')
  }
  return (
    <div className="navbar">
      <div className="navbar-left">
        <img className="netflix-logo" src={logo} alt="Netflix Logo" />
        <ul>
          <li>Home</li>
          <li>TV Shows</li>
          <li>Movies</li>
          <li>New & Popular</li>
          <li>My List</li>
          <li>Browse by language</li>
        </ul>
      </div>
      <div className="navbar-right">
        <button className="language-btn">
          🌐 English <span>▼</span>
        </button>
        <button onClick={signout} className="sign-out-btn">Logout</button>
      </div>
    </div>
  )
}

export default Navbar