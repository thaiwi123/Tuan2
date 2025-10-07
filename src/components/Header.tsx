import { Link, useNavigate } from "react-router-dom";
import { useUserStore } from "../store/userStore";

const Header = () => {
  const { user, logout } = useUserStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="bg-blue-600 text-white py-3 px-6 shadow-md flex justify-between items-center">
      <h1 className="text-xl font-bold">My React App</h1>

      <nav className="flex gap-4 items-center">
        {!user ? (
          <>
            <Link to="/" className="hover:underline">
              Login
            </Link>
            <Link to="/register" className="hover:underline">
              Register
            </Link>
          </>
        ) : (
          <>
            <span className="font-semibold">
              👋 Xin chào, {user.email}
            </span>
            <button
              onClick={handleLogout}
              className="bg-red-500 px-3 py-1 rounded-lg hover:bg-red-600 transition-all"
            >
              Logout
            </button>
          </>
        )}
      </nav>
    </header>
  );
};

export default Header;
