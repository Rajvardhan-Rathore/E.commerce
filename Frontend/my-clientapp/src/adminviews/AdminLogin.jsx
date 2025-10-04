import React, { useState } from "react";
import { Link, Outlet } from "react-router-dom";
import AdminHome from "./AdminHome";
import ReactDOM from "react-dom/client";

function AdminLogin() {
  const [uid, setUId] = useState();
  const [upass, setUPass] = useState();

  const handleUIdText = (evt) => {
    setUId(evt.target.value);
  };
  const handleUPassText = (evt) => {
    setUPass(evt.target.value);
  };
  const handleLoginButton = () => {
    if (uid == "admin" && upass == "abc@123") {
      alert("Login Success");
      const root = ReactDOM.createRoot(document.getElementById("root"));
      root.render(<AdminHome />);
    } else {
      alert("Invalid ID or Password");
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 py-10">
      <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-8">
        <h2 className="text-2xl font-semibold text-center  text-yellow-600  mb-6">
          Administrator Login
        </h2>
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              User ID
            </label>
            <input
              type="text"
              onChange={handleUIdText}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              onChange={handleUPassText}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="button"
            onClick={handleLoginButton}
            className="w-full bg-yellow-500 hover:bg-blue-700 text-white font-semibold py-2 rounded-md transition"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
export default AdminLogin;
