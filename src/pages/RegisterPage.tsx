// src/pages/RegisterPage.tsx
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useUserStore } from "../store/userStore";

const RegisterPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  // Lấy hàm login từ store (cách 1: lấy cả object)
  const { login } = useUserStore(); // OK nhưng sẽ re-render nhiều
  // OR (tốt hơn) const login = useUserStore(state => state.login);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");

    try {
      // Gọi fake API
      const res = await axios.post("https://jsonplaceholder.typicode.com/users", {
        email,
        password,
      });

      if (res.status === 201 || res.status === 200) {
        // <-- SỬA ở đây: truyền email (string), không phải object
        login(email);               // <<<<< CHÍNH XÁC
        setMessage("Đăng ký thành công!");
        setTimeout(() => navigate("/profile"), 1000);
      } else {
        setMessage("Đăng ký thất bại!");
      }
    } catch (error) {
      setMessage("Không thể kết nối tới server!");
      console.error(error);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form onSubmit={handleRegister} className="bg-white shadow-lg p-8 rounded-xl w-96">
        <h2 className="text-2xl font-bold mb-4 text-center">Đăng ký tài khoản</h2>

        <input
          type="email"
          placeholder="Nhập email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="border w-full mb-3 px-3 py-2 rounded-lg"
        />

        <input
          type="password"
          placeholder="Nhập mật khẩu"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="border w-full mb-4 px-3 py-2 rounded-lg"
        />

        <button type="submit" className="bg-green-600 text-white w-full py-2 rounded-lg hover:bg-green-700 transition-all">
          Đăng ký
        </button>

        {message && <p className="mt-4 text-center text-blue-600 font-medium">{message}</p>}

        <p className="mt-4 text-center text-sm text-gray-600">
          Đã có tài khoản? <a href="/" className="text-blue-500 underline">Đăng nhập</a>
        </p>
      </form>
    </div>
  );
};

export default RegisterPage;
