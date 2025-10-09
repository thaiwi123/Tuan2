import React from "react";
import { useNavigate } from "react-router-dom";
import { useUserStore } from "../store/userStore";

const LogoutButton: React.FC = () => {
  const clearEmail = useUserStore((state) => state.clearEmail);
  const navigate = useNavigate();

  const handleLogout = () => {
    clearEmail();
    navigate("/");
  };

  return <button onClick={handleLogout}>Đăng xuất</button>;
};

export default LogoutButton;
