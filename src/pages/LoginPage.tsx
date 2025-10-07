import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
 import { useUserStore } from "../store/userStore";
type LoginForm = {
  email: string;
  password: string;
};

export default function LoginPage() {
  const { register, handleSubmit, formState: { errors } } = useForm<LoginForm>();

const login = useUserStore((state) => state.login);

const onSubmit = (data: LoginForm) => {
  login(data.email);
  alert(`Xin chào ${data.email}`);
  window.location.href = "/profile";
};


  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "100px" }}>
      <form onSubmit={handleSubmit(onSubmit)} className="form">
        <h2>Đăng nhập</h2>

        <div className="form-group">
          <label>Email:</label>
          <input {...register("email", { required: "Email không được để trống" })} />
          {errors.email && <p className="error">{errors.email.message}</p>}
        </div>

        <div className="form-group">
          <label>Mật khẩu:</label>
          <input {...register("password", { required: "Mật khẩu không được để trống" })} type="password" />
          {errors.password && <p className="error">{errors.password.message}</p>}
        </div>

        <button type="submit">Đăng nhập</button>
        <p style={{ marginTop: 10, textAlign: "center" }}>
          Chưa có tài khoản? <Link to="/register">Đăng ký ngay</Link>
        </p>
      </form>
    </div>
  );
}
