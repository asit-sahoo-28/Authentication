import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [user, setUser] = useState({ name: "", email: "" });
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      setUser(storedUser);
    } else {
      navigate("/"); // redirect to login if not logged in
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/"); // redirect to login
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-500 to-violet-700 flex items-center justify-center px-4">
      <div className="bg-white/20 backdrop-blur-md border border-gray-300 rounded-xl p-8 text-center shadow-xl max-w-md w-full">
        <h1 className="text-4xl font-bold text-white mb-4">Welcome, {user.name}!</h1>
        <p className="text-lg text-gray-200 mb-4">Email: {user.email}</p>
        <p className="text-white text-xl mb-6">Glad to have you on the dashboard!</p>
        <button
          onClick={handleLogout}
          className="py-3 px-6 bg-red-500 hover:bg-red-600 text-white rounded-md font-semibold transition-colors"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Dashboard;


