import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../Components/Button";
import { AuthContext } from "../Context/AuthContext";

export default function Dashboard() {
  const { user, logout } = useContext(AuthContext);//context still stores value= logout and user
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    localStorage.removeItem("currentUser");
    navigate("/login");
  }

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 border rounded-lg shadow-md">
      <h1 className="text-3xl font-bold mb-4">
        Dashboard
      </h1>

      <h2 className="text-xl mb-2">
        {/* Welcome, {user?.name} 👋 // if user exist : show name  */}
      </h2>

      <p className="mb-6">
        Email: {user?.email}
      </p>

      <div className="flex gap-4">
        <Button
          text="Age Calculator"
          onClick={() => navigate("/age-calculator")}
        />

        <Button
          text="Logout"
          onClick={handleLogout}
        />
      </div>
    </div>
  );
}