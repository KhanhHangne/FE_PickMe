import React, { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("User login:", { email, password });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-500 via-orange-400 to-orange-600 px-4">
      <div className="flex w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden">
        
        {/* Left: Form */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
          <h1 className="text-4xl font-extrabold text-orange-600 text-center mb-2">
            Pick<span className="text-gray-900">Me</span>
          </h1>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Email"
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-400 focus:outline-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              placeholder="Mật khẩu"
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-400 focus:outline-none"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="submit"
              className="w-full bg-orange-500 text-white py-3 rounded-xl font-semibold text-lg hover:bg-orange-600 transition"
            >
              Đăng nhập
            </button>
          </form>

          <div className="flex justify-between mt-4 text-sm">
            <a href="/forgot-password" className="text-orange-500 hover:underline">
              Quên mật khẩu?
            </a>
            <a href="/register" className="text-orange-500 hover:underline">
              Tạo tài khoản
            </a>
          </div>
        </div>

        {/* Right: Image (ẩn trên mobile) */}
        <div className="hidden md:block md:w-1/2 bg-orange-100">
          <img
            src="https://thietbiquayphim.com/wp-content/uploads/2022/05/meo-chup-anh-do-an-toi-dep.png"
            alt="Food Illustration"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}
