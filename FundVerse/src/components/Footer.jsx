import React from 'react'
import logoSecondary from '../assets/secondaryLogo.jpg'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="col about">
          <img src={logoSecondary} alt="FundVerse" style={{ width: 120, marginBottom: 8 }} />
          <p className="desc">
            Empowering creators and innovators to bring their dreams to life through the power of community funding.
          </p>
        </div>

        <div className="col links">
          <h4>Quick Links</h4>
          <ul>
            <li><a className="footerlinks" href="#/">Home</a></li>
            <li><a className="footerlinks" href="#/discover">Browse</a></li>
            <li><a className="footerlinks" href="#/create">Launch</a></li>
          </ul>
        </div>

        <div className="col contact">
          <h4>Contact</h4>
          <div>support@fundverse.com</div>
          <div>+91 86882 21336</div>
          <div>Ira by Orchid Hyderabad Hitech City</div>
        </div>
      </div>

      <div className="copyright">
        © 2025 FundVerse. All rights reserved.
      </div>
    </footer>
  )
}