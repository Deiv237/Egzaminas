// components/Navbar.jsx
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { logout } = useAuth();

  return (
    <nav className="bg-blue-600 text-white px-4 py-3 shadow-md flex justify-end">
      <button
        onClick={logout}
        className="hover:underline"
      >
        Logout
      </button>
    </nav>
  );
}
