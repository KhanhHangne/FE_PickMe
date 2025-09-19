// src/pages/Admin/RegisterPage.jsx
import React, { useState } from "react";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: "",
    representative: "",
    city: "",
    district: "",
    branches: "",
    orderVolume: "",
    cuisine: "",
    address: "",
    phone: "",
    email: "",
    businessType: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Đăng ký quán:", formData);
    // TODO: Gửi dữ liệu form lên backend
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-500 via-orange-400 to-orange-600 px-4">
      <div className="flex w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* Left: Form */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
          <h1 className="text-3xl font-extrabold text-orange-600 mb-2 text-center">
            Trở thành Đối tác cùng PickMe
          </h1>
          <p className="text-center text-gray-600 mb-6">
            Đăng ký qua form dưới đây. Vui lòng nhập thông tin chính xác.
          </p>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Tên Nhà hàng/Quán ăn"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-400 focus:outline-none"
            />
            <input
              type="text"
              name="representative"
              placeholder="Người đại diện"
              value={formData.representative}
              onChange={handleChange}
              className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-400 focus:outline-none"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <select
                name="city"
                value={formData.city}
                onChange={handleChange}
                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-400 focus:outline-none"
              >
                <option value="">Thành phố</option>
                <option value="Hanoi">Hà Nội</option>
                <option value="HCM">TP. Hồ Chí Minh</option>
              </select>

              <select
                name="district"
                value={formData.district}
                onChange={handleChange}
                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-400 focus:outline-none"
              >
                <option value="">Quận</option>
                <option value="1">Quận 1</option>
                <option value="2">Quận 2</option>
                <option value="3">Quận 3</option>
              </select>

              <input
                type="number"
                name="branches"
                placeholder="Số lượng chi nhánh"
                value={formData.branches}
                onChange={handleChange}
                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-400 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <select
                name="orderVolume"
                value={formData.orderVolume}
                onChange={handleChange}
                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-400 focus:outline-none"
              >
                <option value="">Số lượng đơn hàng</option>
                <option value="0-50">0 - 50 / ngày</option>
                <option value="50-100">50 - 100 / ngày</option>
                <option value="100+">100+ / ngày</option>
              </select>

              <select
                name="cuisine"
                value={formData.cuisine}
                onChange={handleChange}
                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-400 focus:outline-none"
              >
                <option value="">Cuisine - Món chính</option>
                <option value="Vietnamese">Việt Nam</option>
                <option value="Japanese">Nhật Bản</option>
                <option value="FastFood">Fast Food</option>
              </select>
            </div>

            <textarea
              name="address"
              placeholder="Địa chỉ Kinh doanh"
              value={formData.address}
              onChange={handleChange}
              className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-400 focus:outline-none"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="tel"
                name="phone"
                placeholder="Số điện thoại"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-400 focus:outline-none"
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-400 focus:outline-none"
              />
            </div>

            <select
              name="businessType"
              value={formData.businessType}
              onChange={handleChange}
              className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-400 focus:outline-none"
            >
              <option value="">Loại hình Kinh doanh</option>
              <option value="restaurant">Nhà hàng</option>
              <option value="cafe">Quán cafe</option>
              <option value="fastfood">Fast Food</option>
            </select>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-xl font-semibold shadow-md hover:from-orange-600 hover:to-red-600 transition"
            >
              Đăng ký hợp tác
            </button>
          </form>
        </div>

        {/* Right: Image with gradient overlay */}
        <div className="hidden md:block md:w-1/2 relative">
          <img
            src="https://thietbiquayphim.com/wp-content/uploads/2022/05/meo-chup-anh-do-an-toi-dep.png"
            alt="Restaurant kitchen"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-orange-700/50 via-orange-400/30 to-transparent"></div>
        </div>
      </div>
    </div>
  );
}
