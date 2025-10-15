import React, { useState } from 'react';
import './Products.css';

import tomato from '../assets/images/tomato.jpg';
import potato from '../assets/images/potato.jpg';
import maize from '../assets/images/maize.jpg';
import milk from '../assets/images/milk.jpg';
import onions from '../assets/images/onions.jpg';
import carrots from '../assets/images/carrots.jpg';
import cabbages from '../assets/images/cabbages.jpg';
import avocados from '../assets/images/avocados.jpg';
import beans from "../assets/images/beans.jpg";

const products = [
  { name: 'tomato', price: 150, image: tomato },
  { name: 'potato', price: 120, image: potato },
  { name: 'maize', price: 80, image: maize },
  { name: 'milk', price: 60, image: milk },
  { name: 'onions', price: 100, image: onions },
  { name: 'carrots', price: 130, image: carrots },
  { name: 'cabbages', price: 90, image: cabbages },
  { name: 'avocados', price: 250, image: avocados },
  { name: "beans", price: 200, image: beans },
];

const ProductCard = ({ product, quantities, totals, handleQuantityChange, handleOrder }) => (
  <div className="product-card">
    <img src={product.image} alt={product.name} className="product-image" />
    <h2 className="product-name">{product.name}</h2>
    <p className="product-price">Ksh {product.price} / kg</p>

    <input
      type="number"
      min="0"
      placeholder="Quantity (kg)"
      value={quantities[product.name] || ""}
      onChange={(e) => handleQuantityChange(product.name, e.target.value)}
    />
    <p>Total: Ksh {totals[product.name] || 0}</p>
    <button onClick={() => handleOrder(product.name)}>Order</button>
  </div>
);

export default function Products() {
  const [quantities, setQuantities] = useState({});
  const [totals, setTotals] = useState({});

  const handleQuantityChange = (name, value) => {
    const qty = parseInt(value) || 0;
    setQuantities({ ...quantities, [name]: qty });
    const product = products.find((p) => p.name === name);
    setTotals({ ...totals, [name]: qty * product.price });
  };

  const handleOrder = (name) => {
    const quantity = quantities[name] || 0;
    const total = totals[name] || 0;
    if (quantity > 0) {
      alert(`You ordered ${quantity} kg of ${name} for Ksh ${total}`);
    } else {
      alert(`Please enter quantity for ${name} before ordering.`);
    }
  };

  const grandTotal = Object.values(totals).reduce((acc, curr) => acc + curr, 0);

  return (
    <div>
      {/* Menu / Task Bar */}
      <nav className="menu-bar">
        <div className="menu-logo">FarmShop</div>
        <ul className="menu-links">
          <li><a href="/">Home</a></li>
          <li><a href="/products">Products</a></li>
          <li><a href="/about">About</a></li>
          <li><a href="/contact">Contact</a></li>
        </ul>
      </nav>

      {/* Products Grid */}
      <div className="products-container">
        {products.map((product) => (
          <ProductCard
            key={product.name}
            product={product}
            quantities={quantities}
            totals={totals}
            handleQuantityChange={handleQuantityChange}
            handleOrder={handleOrder}
          />
        ))}

        {/* Cart Summary */}
        <div className="cart-summary">
          <h2>Cart Summary</h2>
          {Object.entries(quantities).filter(([_, qty]) => qty > 0).length === 0 ? (
            <p>No items selected</p>
          ) : (
            <ul>
              {Object.entries(quantities)
                .filter(([_, qty]) => qty > 0)
                .map(([name, qty]) => (
                  <li key={name}>
                    {name} - {qty} kg : Ksh {totals[name]}
                  </li>
                ))}
            </ul>
          )}
          <h3>Grand Total: Ksh {grandTotal}</h3>
        </div>
      </div>
    </div>
  );
}
