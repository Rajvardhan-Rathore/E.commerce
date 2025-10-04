import React, { useEffect, useState } from "react";
import ProductList from "../productviews/ProductList";
import BillByID from "./BIllByID";
import ReactDOM from "react-dom/client";
import CustomerLogin from "./CustomerLogin";

function CustomerHome(props) {
  const [custname, setCustName] = useState();
  const [isshowplist, setIsShowPlist] = useState(false);
  const [isshowbill, setIsShowBill] = useState(false);
  useEffect(() => {
    var obj = JSON.parse(sessionStorage.getItem("sessionauth"));
    if (obj != undefined && obj != null) {
      //alert(obj.username)
      setCustName(obj.userfullname);
    } else {
      alert("session expires");
    }
  });
  const handleShoppingButton = () => {
    const root = ReactDOM.createRoot(document.getElementById("root"));
    alert("cid=" + props.data.cid);
    var cid = props.data.cid;
    root.render(<ProductList data={cid}></ProductList>);
  };
  const handleShowBills = () => {
    const root = ReactDOM.createRoot(document.getElementById("root"));
    var cid = props.data.cid;
    root.render(<BillByID data={cid}></BillByID>);
  };
  const handleLogOut = () => {
    sessionStorage.removeItem("sessionauth");
    alert("Customer Session Closed");
    const root = ReactDOM.createRoot(document.getElementById("root"));
    root.render(<CustomerLogin />);
  };
  function togleShopping() {
    setIsShowPlist((isshowplist) => !isshowplist);
  }
  function togleBill() {
    setIsShowBill((isshowbill) => !isshowbill);
  }
  return (
    <div className="p-6 max-w-2xl mx-auto mt-6 bg-white rounded-lg shadow-lg">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          Welcome, <span className="text-blue-600">{props.data.cfname}</span>
        </h2>
        <p className="text-gray-600">
          Current session for: <span className="font-semibold">{custname}</span>
        </p>
        <p className="text-sm text-gray-500">Customer ID: {props.data.cid}</p>
      </div>

      <div className="flex flex-col items-center gap-3 mb-6">
        <img
          src={`http://localhost:9669/customer/getimage/${props.data.cpicname}`}
          alt="Customer"
          className="w-28 h-28 rounded-full border border-gray-300 shadow-md"
        />
      </div>

      <div className="flex justify-center gap-4 mb-6">
        <button
          onClick={togleShopping}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg shadow hover:bg-blue-700 transition"
        >
          Shopping
        </button>
        <button
          onClick={togleBill}
          className="bg-green-600 text-white px-5 py-2 rounded-lg shadow hover:bg-green-700 transition"
        >
          Show Bill
        </button>
        <button
          onClick={handleLogOut}
          className="bg-red-600 text-white px-5 py-2 rounded-lg shadow hover:bg-red-700 transition"
        >
          Logout
        </button>
      </div>

      <div className="mb-4">
        {isshowplist && <ProductList data={props.data.cid} />}
        {isshowbill && <BillByID data={props.data.cid} />}
      </div>

      <div className="text-center mt-6">
        <p className="text-xs text-yellow-700 bg-yellow-100 py-1 rounded">
          <marquee behavior="scroll" direction="left">
            www.Shopsy.com
          </marquee>
        </p>
      </div>
    </div>
  );
}

export default CustomerHome;
