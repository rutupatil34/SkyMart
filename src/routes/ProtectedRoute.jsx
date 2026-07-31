import React, { useContext } from "react";
import { Navigate, Outlet } from "react-router";
import { Auth } from "../context/AuthContext";
import Navbar from "../components/Navbar";

const ProtectedRoute = () => {
  const { loggedInUsers } = useContext(Auth);

  if (!loggedInUsers) {
    return <Navigate to={"/"} />;
  }

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white">
      <Navbar />
      <Outlet />
    </div>
  );
};

export default ProtectedRoute;
