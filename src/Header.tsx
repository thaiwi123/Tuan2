import { useUserStore } from "./store/userStore";
import { Link } from "react-router-dom";

export default function Header() {
  const email = useUserStore((state) => state.email);

  return (
    <header
      style={{
        background: "#eee",
        padding: "10px",
        marginBottom: "20px",
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      <div>
        <Link to="/">🏡 Trang chủ</Link>
        {email && (
          <Link to="/dashboard" style={{ marginLeft: 10 }}>
            📊 Dashboard
          </Link>
        )}
      </div>
    </header>
  );
}
