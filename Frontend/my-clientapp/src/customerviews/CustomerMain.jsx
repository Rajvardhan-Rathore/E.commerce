import React from "react";
// import custpic from "./custpic.png";
import { BrowserRouter, Link, Outlet } from "react-router-dom";
// import "./index.css";

function CustomerMain() {
  return (
    <div>
      <center>
        {/* <img src={custpic} alt="" height={200} width={800} /> */}

        <nav>
          <ul>
            <li>
              <Link to="customerlogin"> Login </Link>
            </li>
            <li>
              <Link to="customerreg"> Registration </Link>
            </li>
          </ul>
        </nav>
        <Outlet />
      </center>
    </div>
  );
}
export default CustomerMain;
