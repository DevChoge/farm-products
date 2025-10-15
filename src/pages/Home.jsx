import React from 'react';
import './Home.css';
import tomato from '../assets/images/tomato.jpg';
import milk from '../assets/images/milk.jpg';
import beans from '../assets/images/beans.jpg';

export default function Home() {
  return (
    <div className="home-container">
      {/* Menu */}
      <nav className="menu-bar">
        <div className="menu-logo">FarmShop</div>
        <ul className="menu-links">
          <li><a href="/">Home</a></li>
          <li><a href="/products">Products</a></li>
          <li><a href="/about">About</a></li>
          <li><a href="/contact">Contact</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay">
          <h1>Fresh Farm Products, Direct to Your Doorstep</h1>
          <p>Organic, high-quality, and locally sourced daily.</p>
          <a href="/products" className="shop-now-btn">Shop Now</a>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-products">
        <h2>Featured Products</h2>
        <div className="products-grid">
          <div className="product-card">
            <img src={tomato} alt="Tomatoes" />
            <h3>Tomatoes</h3>
            <p>Ksh 150 / kg</p>
          </div>
          <div className="product-card">
            <img src={milk} alt="Milk" />
            <h3>Milk</h3>
            <p>Ksh 60 / litre</p>
          </div>
          <div className="product-card">
            <img src={beans} alt="Beans" />
            <h3>Beans</h3>
            <p>Ksh 200 / kg</p>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <h2>Our Product Categories</h2>
        <div className="categories-grid">
          <div className="category-card">
            <h3>Vegetables</h3>
            <p>Fresh, organic vegetables delivered to your kitchen.</p>
          </div>
          <div className="category-card">
            <h3>Dairy Products</h3>
            <p>Milk, yogurt, and other dairy essentials of top quality.</p>
          </div>
          <div className="category-card">
            <h3>Grains & Pulses</h3>
            <p>Maize, beans, and more, locally sourced and healthy.</p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <h2>What Our Customers Say</h2>
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <p>"The farm products are always fresh and delivered on time. Highly recommend FarmShop!"</p>
            <h4>- Alice W.</h4>
          </div>
          <div className="testimonial-card">
            <p>"I love the variety and quality of vegetables. The dark theme of the site makes browsing enjoyable!"</p>
            <h4>- John K.</h4>
          </div>
          <div className="testimonial-card">
            <p>"Easy ordering and amazing customer service. I always get my beans and milk from here."</p>
            <h4>- Grace M.</h4>
          </div>
        </div>
      </section>
    </div>
  );
}
