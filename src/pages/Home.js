import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Fresh Donuts Made Daily</h1>
          <p>Handcrafted donuts with premium ingredients and creative flavors</p>
          <div className="hero-buttons">
            <Link to="/menu" className="btn-primary">View Menu</Link>
            <button className="btn-secondary">Order Online</button>
          </div>
        </div>
      </section>

      <section className="featured">
        <div className="container">
          <h2>Our Signature Donuts</h2>
          <div className="donut-grid">
            <div className="donut-card">
              <div className="donut-image glazed"></div>
              <h3>Classic Glazed</h3>
              <p>Our signature soft, fluffy donut with sweet glaze</p>
              <span className="price">$3.50</span>
            </div>
            <div className="donut-card">
              <div className="donut-image chocolate"></div>
              <h3>Chocolate Frosted</h3>
              <p>Rich chocolate frosting topped with sprinkles</p>
              <span className="price">$4.00</span>
            </div>
            <div className="donut-card">
              <div className="donut-image boston-cream"></div>
              <h3>Boston Cream</h3>
              <p>Vanilla custard filled with chocolate glaze</p>
              <span className="price">$4.50</span>
            </div>
          </div>
        </div>
      </section>

      <section className="about-preview">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2>Our Story</h2>
              <p>For over a decade, we've been serving the community with fresh, handcrafted donuts made from scratch every morning. Our passion for quality and creativity keeps our customers coming back for more.</p>
              <Link to="/about" className="btn-primary">Learn More</Link>
            </div>
            <div className="about-image"></div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;