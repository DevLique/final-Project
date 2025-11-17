import React from 'react';
import { Link } from 'react-router-dom';
import './LandingPage.css';

function LandingPage() {
  return (
    <div className="landing-page">
      <div className="landing-content">
        <h1 className="company-name">Paradise Nursery</h1>
        <p className="company-description">
          Welcome to Paradise Nursery, your premier destination for premium houseplants. 
          We specialize in bringing nature's beauty into your home with carefully curated 
          tropical plants, succulents, and vines. Each plant is hand-selected to ensure 
          the highest quality and health, perfect for both beginners and experienced plant 
          enthusiasts. Transform your living space into a green oasis with our collection.
        </p>
        <Link to="/products" className="get-started-btn">Get Started</Link>
      </div>
    </div>
  );
}

export default LandingPage;
