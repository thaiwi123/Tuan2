import { useForm } from "react-hook-form";

type RegisterForm = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export default function FormRegister() {
  const { register, handleSubmit, watch, formState: { errors } } = useForm<RegisterForm>();

  const onSubmit = (data: RegisterForm) => {
    console.log("Register Data:", data);
    alert(`Đăng ký thành công cho: ${data.name}`);
  };

  const password = watch("password");

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="form">
      <h2>Đăng ký</h2>

      <div className="form-group">
        <label>Họ và tên:</label>
        <input {...register("name", { required: "Tên không được để trống" })} placeholder="Nhập họ tên" />
        {errors.name && <p className="error">{errors.name.message}</p>}
      </div>

      <div className="form-group">
        <label>Email:</label>
        <input
          {...register("email", {
            required: "Email không được để trống",
            pattern: { value: /^\S+@\S+$/i, message: "Email không hợp lệ" },
          })}
          type="email"
          placeholder="Nhập email"
        />
        {errors.email && <p className="error">{errors.email.message}</p>}
      </div>

      <div className="form-group">
        <label>Mật khẩu:</label>
        <input
          {...register("password", { required: "Mật khẩu không được để trống", minLength: { value: 6, message: "Tối thiểu 6 ký tự" } })}
          type="password"
          placeholder="Nhập mật khẩu"
        />
        {errors.password && <p className="error">{errors.password.message}</p>}
      </div>

      <div className="form-group">
        <label>Nhập lại mật khẩu:</label>
        <input
          {...register("confirmPassword", {
            required: "Vui lòng nhập lại mật khẩu",
            validate: (value) => value === password || "Mật khẩu không khớp",
          })}
          type="password"
          placeholder="Xác nhận mật khẩu"
        />
        {errors.confirmPassword && <p className="error">{errors.confirmPassword.message}</p>}
      </div>

      <button type="submit">Đăng ký</button>
      <p style={{ marginTop: 10, textAlign: "center" }}>
  Đã có tài khoản? <a href="/login">Đăng nhập</a>
</p>

    </form>
  );
}
