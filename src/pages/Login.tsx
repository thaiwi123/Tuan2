import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useUserStore } from "../store/userStore";

interface LoginFormInputs {
  email: string;
}

const Login: React.FC = () => {
  const { register, handleSubmit } = useForm<LoginFormInputs>();
  const navigate = useNavigate();
  const setEmail = useUserStore((state) => state.setEmail);

  const onSubmit = (data: LoginFormInputs) => {
    setEmail(data.email);
    navigate("/dashboard");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("email")} placeholder="Email" required />
      <button type="submit">Đăng nhập</button>
    </form>
  );
};

export default Login;
