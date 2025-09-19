// src/pages/Homepage.jsx
import React from "react";
import { Link } from "react-router-dom";
import { Utensils, ShoppingBag, BarChart3 } from "lucide-react"; 
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer"

const Homepage = () => {
  return (
    <div className="bg-gray-50">

      {/* Hero Section */}
      <section className="bg-orange-500 text-white py-28 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl font-extrabold mb-4">
            Quản lý quán ăn dễ dàng với{" "}
            <span className="text-gray-900">PickMe</span>
          </h1>
          <p className="mb-8 text-lg md:text-xl">
            Tăng đơn hàng, quản lý menu và theo dõi doanh thu mọi lúc mọi nơi.
          </p>
          <div className="flex justify-center gap-4">
            <Link
              to="/register"
              className="px-8 py-3 bg-white text-orange-500 font-semibold rounded-xl hover:bg-gray-100 transition"
            >
              Đăng ký quán ngay
            </Link>
            <Link
              to="/login"
              className="px-8 py-3 bg-gray-900 text-white font-semibold rounded-xl hover:bg-gray-800 transition"
            >
              Đăng nhập
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center md:text-left md:flex md:items-center md:gap-12">
          <div className="md:w-1/2">
            <h2 className="text-4xl font-bold mb-4">Vì sao chọn PickMe?</h2>
            <p className="text-gray-700 mb-4">
              PickMe là nền tảng giúp các quán ăn tăng trưởng nhanh chóng trên môi trường online. 
              Quản lý menu, nhận đơn hàng và xem báo cáo doanh thu mọi lúc.
            </p>
            <p className="text-gray-700">
              Giao diện trực quan, dễ sử dụng, phù hợp cho mọi loại quán ăn từ nhỏ đến lớn.
            </p>
          </div>
          <div className="md:w-1/2 mt-8 md:mt-0">
            <img
              src="https://thietbiquayphim.com/wp-content/uploads/2022/05/meo-chup-anh-do-an-toi-dep.png"
              alt="Food Illustration"
              className="w-full rounded-xl shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-100 py-20 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12">Tính năng nổi bật</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="bg-white shadow-lg rounded-xl p-6 flex flex-col items-center">
              <Utensils className="text-orange-500 w-12 h-12 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Quản lý menu</h3>
              <p className="text-gray-600">
                Thêm, sửa, xóa món ăn nhanh chóng và dễ dàng.
              </p>
            </div>

            <div className="bg-white shadow-lg rounded-xl p-6 flex flex-col items-center">
              <ShoppingBag className="text-orange-500 w-12 h-12 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Nhận đơn trực tuyến</h3>
              <p className="text-gray-600">
                Đơn hàng từ khách sẽ được gửi trực tiếp đến quán của bạn.
              </p>
            </div>

            <div className="bg-white shadow-lg rounded-xl p-6 flex flex-col items-center">
              <BarChart3 className="text-orange-500 w-12 h-12 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Theo dõi doanh thu</h3>
              <p className="text-gray-600">
                Thống kê chi tiết về đơn hàng, doanh thu và hiệu quả kinh doanh.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How to Register Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12">Cách đăng ký quán trên PickMe</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            
            <div className="bg-white shadow-lg rounded-xl p-6 flex flex-col items-center">
              <div className="text-4xl mb-4">1️⃣</div>
              <h3 className="text-xl font-semibold mb-2">Tạo tài khoản</h3>
              <p>Nhập thông tin cơ bản của quán và chủ quán để đăng ký.</p>
            </div>

            <div className="bg-white shadow-lg rounded-xl p-6 flex flex-col items-center">
              <div className="text-4xl mb-4">2️⃣</div>
              <h3 className="text-xl font-semibold mb-2">Cập nhật menu</h3>
              <p>Thêm các món ăn, giá cả và hình ảnh minh họa cho quán.</p>
            </div>

            <div className="bg-white shadow-lg rounded-xl p-6 flex flex-col items-center">
              <div className="text-4xl mb-4">3️⃣</div>
              <h3 className="text-xl font-semibold mb-2">Nhận đơn hàng</h3>
              <p>Bắt đầu nhận đơn trực tuyến và quản lý doanh thu hiệu quả.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-orange-500 text-white text-center">
        <h2 className="text-3xl font-bold mb-6">Sẵn sàng bắt đầu?</h2>
        <div className="flex justify-center gap-4">
          <Link
            to="/register"
            className="px-8 py-3 bg-white text-orange-500 font-semibold rounded-xl hover:bg-gray-100 transition"
          >
            Đăng ký quán ngay
          </Link>
          <Link
            to="/login"
            className="px-8 py-3 bg-gray-900 text-white font-semibold rounded-xl hover:bg-gray-800 transition"
          >
            Đăng nhập
          </Link>
        </div>
      </section>

    </div>
  );
};

export default Homepage;
