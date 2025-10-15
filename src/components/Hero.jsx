import React from "react";

const Hero = () => {
  return (
    <section className="bg-green-500 text-white py-20 text-center">
      <h2 className="text-4xl md:text-5xl font-bold mb-4">
        Fresh Farm Products
      </h2>
      <p className="text-lg md:text-xl mb-6">
        Get the best prices on healthy and organic produce
      </p>
      <a
        href="#products"
        className="bg-white text-green-600 font-semibold px-6 py-3 rounded-lg shadow hover:bg-green-100 transition"
      >
        Shop Now
      </a>
    </section>
  );
};

export default Hero;
