import { Navigate } from "react-router-dom";
import { useUserStore } from "../store/userStore";

interface PrivateRouteProps {
  children: React.ReactNode;
}

export default function PrivateRoute({ children }: PrivateRouteProps) {
  const { isLoggedIn } = useUserStore();

  if (!isLoggedIn) {
    // Nếu chưa đăng nhập → chuyển hướng về trang Home
    return <Navigate to="/" replace />;
  }

  // Nếu đã đăng nhập → hiển thị nội dung bên trong
  return <>{children}</>;
}
