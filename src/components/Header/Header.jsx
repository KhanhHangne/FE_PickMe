import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-orange-500 to-orange-600 fixed top-0 left-0 w-full z-50 shadow-md">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-4xl font-extrabold text-white">
          Pick<span className="text-yellow-300">Me</span>
        </Link>

        {/* Menu */}
        <nav className="hidden md:flex space-x-6 text-white font-medium">
          <Link to="/" className="hover:text-yellow-200 transition">Trang chủ</Link>
          <a href="#features" className="hover:text-yellow-200 transition">Tính năng</a>
          <Link to="/register" className="hover:text-yellow-200 transition">Đăng ký</Link>
          <Link to="/login" className="hover:text-yellow-200 transition">Đăng nhập</Link>
        </nav>
      </div>
    </header>
  );
}
