import React from 'react'
import logoPrimary from '../assets/primaryLogo.jpg' // kept for hero

export default function Home() {
  return (
    <div className="site">
      <main>
        <section className="hero">
          <div className="container hero-inner">
            <div className="hero-left">
              <h1>FundVerse</h1>
              <h2 className="sub">Where Ideas Take Flight & Futures Are Built</h2>
              <p className="lead">
                FundVerse is India's premier crowdfunding platform where innovators,
                creators, and dreamers come together to turn visionary ideas into reality.
              </p>
              <div className="actions">
                <a className="btn primary" href="#/discover">Explore Projects</a>
                <a className="btn outline" href="#/create">Start a Campaign</a>
              </div>
            </div>

            <aside className="hero-right">
              <div className="stat-card">
                <div className="stat-number">10,000+</div>
                <div className="stat-label">Active Backers</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">₹2.5M+</div>
                <div className="stat-label">Funded Projects</div>
              </div>
            </aside>
          </div>
        </section>

        <section className="metrics container">
          <div className="metric">₹420Cr+<div className="metric-label">Total Funded</div></div>
          <div className="metric">10K+<div className="metric-label">Projects Launched</div></div>
          <div className="metric">2.5L+<div className="metric-label">Active Backers</div></div>
          <div className="metric">50+<div className="metric-label">Cities</div></div>
        </section>

        <section className="features container">
          <div className="feature-card">
            <div className="feature-title">Secure & Trusted</div>
            <p>Your funds and data are protected with bank-level encryption and industry-leading security measures.</p>
          </div>
          <div className="feature-card">
            <div className="feature-title">Quick & Easy</div>
            <p>Launch your campaign in minutes with our intuitive platform — from setup to funding.</p>
          </div>
          <div className="feature-card">
            <div className="feature-title">Community Driven</div>
            <p>Join a vibrant community of creators and backers. Get support, share ideas, and grow together.</p>
          </div>
        </section>
      </main>
    </div>
  )
}