import React from "react";
import { Outlet } from "react-router-dom";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";

export default function Layout() {
  return (
    
    <div className="flex flex-col min-h-screen">
      <Header />
      {/* thêm padding-top để tránh header đè lên nội dung */}
      <main className="flex-grow pt-24">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
