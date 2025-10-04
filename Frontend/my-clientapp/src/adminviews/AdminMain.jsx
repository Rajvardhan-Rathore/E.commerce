import React from "react";
import { Link, Outlet } from "react-router-dom";

function AdminMain() {
  return (
    <div>
      <center>
        <h2>Admin Panel</h2>
        <nav>
          <ul style={{ listStyleType: "none", padding: 0 }}>
            <li>
              <Link to="adminlogin">Login</Link>
            </li>
            <li>
              <Link to="adminreg">Registration</Link>
            </li>
          </ul>
        </nav>

        {/* Renders the nested route components */}
        <Outlet />
      </center>
    </div>
  );
}

export default AdminMain;
