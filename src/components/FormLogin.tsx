import { useForm } from "react-hook-form";

type LoginForm = {
  email: string;
  password: string;
};

export default function FormLogin() {
  const { register, handleSubmit, formState: { errors } } = useForm<LoginForm>();

  const onSubmit = (data: LoginForm) => {
    console.log("Login Data:", data);
    alert(`Email: ${data.email}\nPassword: ${data.password}`);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="form">
      <h2>Đăng nhập</h2>

      <div className="form-group">
        <label>Email:</label>
        <input
          {...register("email", { required: "Email không được để trống" })}
          type="email"
          placeholder="Nhập email"
        />
        {errors.email && <p className="error">{errors.email.message}</p>}
      </div>

      <div className="form-group">
        <label>Mật khẩu:</label>
        <input
          {...register("password", { required: "Mật khẩu không được để trống" })}
          type="password"
          placeholder="Nhập mật khẩu"
        />
        {errors.password && <p className="error">{errors.password.message}</p>}
      </div>

      <button type="submit">Đăng nhập</button>
    </form>
  );
}
