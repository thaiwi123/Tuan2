import { Navigate } from "react-router-dom";
import { useUserStore } from "../store/userStore";

interface PrivateRouteProps {
  children: React.ReactNode; // dùng ReactNode để tránh lỗi kiểu dữ liệu
}

const PrivateRoute = ({ children }: PrivateRouteProps) => {
  const email = useUserStore((state) => state.email);
  return email ? <>{children}</> : <Navigate to="/" />;
};

export default PrivateRoute;
