
import { useNavigate } from "react-router-dom";
import { useUserStore } from "../store/userStore";

export default function Home() {
  const email = useUserStore((s) => s.email);
  const clearEmail = useUserStore((s) => s.clearEmail);
  const navigate = useNavigate();

  const handleLogout = () => {
    clearEmail();
    navigate("/");
  };

  return (
    <div>
      <h1>Chào mừng, {email}</h1>
      <button onClick={handleLogout}>Đăng xuất</button>
    </div>
  );
}
