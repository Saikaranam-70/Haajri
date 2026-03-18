import React from 'react'
import heroImage from '../../assets/Dummy/home.jpg'
import CompanySlider from '../CompanySlider/CompanySlider'
import './Home.css'

const Home = () => {
  return (
    <div className="home-wrapper">

      {/* ── HERO ── */}
      <section className="home-hero">

        {/* background decorative blobs */}
        <div className="home-blob home-blob-1" />
        <div className="home-blob home-blob-2" />

        {/* LEFT — content */}
        <div className="home-content">
          <span className="home-tag">#WeAreHaajri</span>

          <h1 className="home-heading">
            <span className="home-heading-accent">Customers' Choice</span>
            {" "}for Talent-Focused enterprises across Asia
          </h1>

          <p className="home-subtext">
            Bring experience, insights, and people strategy together on our
            comprehensive, new-age SaaS platform
          </p>

          <form className="home-form" onSubmit={e => e.preventDefault()}>
            <input
              className="home-input"
              type="email"
              placeholder="name@companyname.com"
              required
            />
            <button className="home-btn" type="submit">Let's Talk</button>
          </form>

          <p className="home-footnote">
            Voted Customers' Choice in 2024 Gartner Peer Insights 'Voice of the
            Customer' Report for Cloud HCM Suites for 1000+ Employee Enterprises
          </p>
        </div>

        {/* RIGHT — image */}
        <div className="home-image-wrap">
          <div className="home-image-ring" />
          <img src={heroImage} alt="Hero" className="home-image" />
          {/* floating badge */}
          <div className="home-badge">
            <span className="home-badge-num">2026</span>
            <span className="home-badge-label">Haajri<br />.in</span>
          </div>
        </div>

      </section>

      {/* ── SLIDER ── */}
      <div className="home-slider-wrap">
        <CompanySlider />
      </div>

    </div>
  )
}

export default Home