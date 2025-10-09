import React from "react";
import { useUserStore } from "../store/userStore";
import LogoutButton from "../components/LogoutButton";

const Dashboard: React.FC = () => {
  const email = useUserStore((state) => state.email);

  return (
    <div>
      <h1>Chào {email} 👋</h1>
      <LogoutButton />
    </div>
  );
};

export default Dashboard;
