import { useUserStore } from "../store/userStore";

const ProfilePage = () => {
  const { user, logout } = useUserStore();

  if (!user) {
    return (
      <div className="text-center mt-20 text-red-600">
        <h2>Bạn chưa đăng nhập!</h2>
        <a href="/" className="text-blue-500 underline">Quay lại đăng nhập</a>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-xl p-8 w-96 text-center">
        <h1 className="text-2xl font-bold mb-4">Xin chào 👋</h1>
        <p className="text-lg mb-6">{user.email}</p>

        <button
          onClick={() => {
            logout();
            alert("Đã đăng xuất!");
            window.location.href = "/";
          }}
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-all"
        >
          Đăng xuất
        </button>
      </div>
    </div>
  );
};

export default ProfilePage;
