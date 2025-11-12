import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <div className="container">
        <div className="about-hero">
          <h1>Our Story</h1>
          <p>From a small family kitchen to your favorite donut shop</p>
        </div>

        <div className="about-content">
          <div className="story-section">
            <div className="story-text">
              <h2>How It All Began</h2>
              <p>
                Donut Delight started in 2010 when our founder, Sarah Johnson, 
                began baking donuts in her home kitchen for local farmers markets. 
                What began as a passion project quickly grew into a community favorite.
              </p>
              <p>
                Today, we continue to use Sarah's original recipes while incorporating 
                new, innovative flavors that keep our customers excited and coming back for more.
              </p>
            </div>
            <div className="story-image"></div>
          </div>

          <div className="values-section">
            <h2>Our Values</h2>
            <div className="values-grid">
              <div className="value-card">
                <h3>Freshness</h3>
                <p>We bake all our donuts fresh every morning using the finest ingredients</p>
              </div>
              <div className="value-card">
                <h3>Quality</h3>
                <p>Premium ingredients and traditional techniques ensure the best taste</p>
              </div>
              <div className="value-card">
                <h3>Community</h3>
                <p>We're proud to be part of the local community and support local events</p>
              </div>
              <div className="value-card">
                <h3>Innovation</h3>
                <p>While honoring traditions, we're always creating new exciting flavors</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;