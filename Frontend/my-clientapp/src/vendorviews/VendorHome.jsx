import React, { useState, useEffect } from "react";
import ReactDom from "react-dom/client";
import VendorLogin from "./VendorLogin";
import Product from "../productviews/Product";

function VendorHome(props) {
  const [vendname, setVendName] = useState();

  useEffect(() => {
    var obj = JSON.parse(sessionStorage.getItem("vsessionauth"));
    if (obj !== undefined && obj !== null) {
      setVendName(obj.vuserfullname);
    } else {
      alert("Vendor Session expired");
    }
  });

  const handleAddProductButton = () => {
    const root = ReactDom.createRoot(document.getElementById("root"));
    root.render(<Product data={props.data.vid} />);
  };

  const handleLogOut = () => {
    sessionStorage.removeItem("vsessionauth");
    alert("Vendor Session Closed");
    const root = ReactDom.createRoot(document.getElementById("root"));
    root.render(<VendorLogin />);
  };

  return (
    <div className="p-6 bg-gray-100 rounded-lg shadow-md max-w-md mx-auto mt-10 space-y-4 text-center">
      <p className="text-gray-700 text-sm">
        Current Session Running for{" "}
        <span className="font-semibold">{vendname}</span>
      </p>

      <h4 className="bg-yellow-300 text-black font-bold py-2 rounded-md">
        Vendor Home Page
      </h4>

      <h5 className="text-gray-800 font-medium">Vendor Id: {props.data.vid}</h5>
      <h5 className="text-gray-800 font-medium">
        Welcome, {props.data.vfname}
      </h5>

      <img
        src={`http://localhost:9669/vendor/getimage/${props.data.vpicname}`}
        height={100}
        width={100}
        alt="Vendor"
        className="mx-auto rounded-full border border-gray-300"
      />

      <div className="flex justify-center space-x-4 pt-4">
        <button
          onClick={handleAddProductButton}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition"
        >
          Manage Product
        </button>
        <button
          onClick={handleLogOut}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default VendorHome;
