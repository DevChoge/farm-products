import React from 'react';
import ProductCard from './ProductCard';

const products = [
  {
    image: 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=400&q=80',
    title: 'Tomatoes',
    description: 'Fresh, juicy tomatoes straight from the farm.',
  },
  {
    image: 'https://images.unsplash.com/photo-1582515073490-399813f41e07?auto=format&fit=crop&w=400&q=80',
    title: 'Spinach',
    description: 'Crisp and healthy green spinach leaves.',
  },
  {
    image: 'https://images.unsplash.com/photo-1617196030463-9fc9302c9f51?auto=format&fit=crop&w=400&q=80',
    title: 'Farm Eggs',
    description: 'Free-range eggs full of nutrients.',
  },
  {
    image: 'https://images.unsplash.com/photo-1601004890684-6e1b70e6f69a?auto=format&fit=crop&w=400&q=80',
    title: 'Honey',
    description: 'Pure, natural honey harvested locally.',
  },
];

const ProductGrid = () => {
  return (
    <section id="products" className="max-w-7xl mx-auto px-6 py-16">
      <h2 className="text-3xl font-bold text-center mb-12">Our Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((p, index) => (
          <ProductCard key={index} {...p} />
        ))}
      </div>
    </section>
  );
};

export default ProductGrid;
