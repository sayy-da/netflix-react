import React from 'react'
import './Footer.css'
 const Footer = () => {
  return (
  
      <div  className="footer">
      <div className="footer-container">
        <p className="footer-call">Questions? Call 000-800-919-1743</p>
        <div className="footer-links">
          <div>
            <a href="#">FAQ</a>
            <a href="#">Investor Relations</a>
            <a href="#">Privacy</a>
            <a href="#">Speed Test</a>
          </div>
          <div>
            <a href="#">Help Center</a>
            <a href="#">Jobs</a>
            <a href="#">Cookie Preferences</a>
            <a href="#">Legal Notices</a>
          </div>
          <div>
            <a href="#">Account</a>
            <a href="#">Ways to Watch</a>
            <a href="#">Corporate Information</a>
            <a href="#">Only on Netflix</a>
          </div>
          <div>
            <a href="#">Media Center</a>
            <a href="#">Terms of Use</a>
            <a href="#">Contact Us</a>
          </div>
        </div>
        <div className="footer-language">
          <select>
            <option>English</option>
            <option>हिन्दी</option>
          </select>
        </div>
        <p className="footer-bottom">Netflix India</p>
      </div>
    </div>

  )
}

export default Footer