import React from "react";
import "./travel.css";
const destinations = [
  {
    name: "Paris, France",
    img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200&q=80",
  },
  {
    name: "Santorini, Greece",
    img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80",
  },
  {
    name: "Kyoto, Japan",
    img: "https://images.unsplash.com/photo-1549692520-acc6669e2f0c?w=1200&q=80",
  },
];

export default function Travel() {
  return (
    <div className="voyaz-root">
      <header className="voyaz-header">
        <div className="container nav-row">
          <div className="brand">
            Travel<span>Demo</span>
          </div>
          <nav className="nav">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#tourspackages">Tours Packages</a>
            <a href="#attractionsandexperiences">Attractions and Experiences</a>
            <a href="#destination">Destination</a>
            <a href="#blogs">Blogs</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-overlay">
            <div className="container hero-content">
              <h1>Where Every Step Tells a Story</h1>
            </div>
          </div>
        </section>
      </main>

      <section className="welcome-section">
        <div className="container welcome-grid">
          <div className="welcome-image card">
            <img
              src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200&q=80"
              alt="Sigiriya Rock"
            />
          </div>

          <div className="welcome-content">
            <div className="voyaz-mark">
              Voyaz
              <span className="voyaz-small">TRAVEL</span>
            </div>
            <h2>Welcome to Voyaz Travel</h2>
            <div className="hr"></div>
            <p>
              At <strong>Voyaz Travel</strong>, a trusted inbound Destination
              Management Company in Sri Lanka, we create unforgettable travel
              experiences for international visitors.
            </p>
            <p>
              With deep local expertise and a passion for sharing Sri Lanka's
              vibrant culture, stunning landscapes, and hidden gems, we craft
              tailor-made tours that capture the island's true spirit.
            </p>
            <p>
              From your arrival to departure, every detail is thoughtfully
              handled to ensure a seamless, immersive, and enriching
              journey—helping you experience Sri Lanka through the eyes of those
              who know it best.
            </p>
            <a className="btn-read" href="#">
              READ MORE &rarr;
            </a>
          </div>
        </div>
      </section>

      <footer className="voyaz-footer">
        <div className="container footer-grid">
          <div>
            <h4>Travel</h4>
            <p>
              Planning memorable trips since 20XX. Contact: hello@voyaz.example
            </p>
          </div>
          <div>
            <h4>Quick links</h4>
            <a href="#">About</a>
            <a href="#">Careers</a>
            <a href="#">Press</a>
          </div>
          <div>
            <h4>Support</h4>
            <a href="#">Help Center</a>
            <a href="#">Cancellation</a>
            <a href="#">Privacy</a>
          </div>
        </div>
        <div className="container copyright">
          © {new Date().getFullYear()} Travel Demo. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
