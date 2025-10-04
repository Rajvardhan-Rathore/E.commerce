import React from "react";
import { Link, Outlet } from "react-router-dom";
// import venderpic from "";
// import "../index.css";
function VendorMain() {
  return (
    <div>
      <center>
        {/* <img src={venderpic} height={200} width={800} /> */}
        <nav>
          <ul>
            <li>
              <Link to="vendorlogin">Login</Link>
            </li>
            <li>
              <Link to="vendorreg">Registration</Link>
            </li>
          </ul>
          <Outlet />
        </nav>
      </center>
    </div>
  );
}
export default VendorMain;
