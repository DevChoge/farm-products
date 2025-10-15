import React from "react";
import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-green-600 text-white py-10 mt-16">
      <div className="container mx-auto text-center">
        <p className="mb-4">&copy; {new Date().getFullYear()} Farm Products. All rights reserved.</p>
        <div className="flex justify-center space-x-6">
          <a href="#"><FaFacebook size={24} className="hover:text-green-200" /></a>
          <a href="#"><FaTwitter size={24} className="hover:text-green-200" /></a>
          <a href="#"><FaInstagram size={24} className="hover:text-green-200" /></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
