import React, { useState } from "react";
import StateMgt from "./StateMgt";
import CityMgt from "./CityMgt";
import ProductCatgMgt from "./ProductCatg";
import VendorMgt from "./VendorMgt";
import "../index.css";
import ShowBills from "./ShowBills";
// import AdminMain from "./AdminMain";
import ReactDOM from "react-dom/client";
import MainPage from "../MainPage";
import ProductList from "./ProductList";
import CustomerMgt from "./CustomerMgt";

function AdminHome() {
  const [isstateshow, setIsStateShow] = useState(false);
  const [iscityshow, setIsCityShow] = useState(false);
  const [ispcatgshow, setIsPCatgShow] = useState(false);
  const [isvendorshow, setIsVendorShow] = useState(false);
  const [isbillshow, setIsBillShow] = useState(false);
  const [isproductlistshow, setIsProductListShow] = useState(false);
  const [iscustomershow, setIsCustomerShow] = useState(false);
  function togleState() {
    setIsStateShow((isstateshow) => !isstateshow);
  }

  function togleCity() {
    setIsCityShow((iscityshow) => !iscityshow);
  }

  function togleProductCatg() {
    setIsPCatgShow((ispcatgshow) => !ispcatgshow);
  }

  function togleVendor() {
    setIsVendorShow((isvendorshow) => !isvendorshow);
  }

  function togleBill() {
    setIsBillShow((isbillshow) => !isbillshow);
  }

  function togleProductList() {
    setIsProductListShow((isproductlistshow) => !isproductlistshow);
  }

  function togleCustomerList() {
    setIsCustomerShow((iscustomershow) => !iscustomershow);
  }

  function LogOutButtonClick() {
    const root = ReactDOM.createRoot(document.getElementById("root"));
    root.render(<MainPage></MainPage>);
  }
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-3xl font-bold text-gray-700 mb-6">
          Admin Home Page
        </h1>

        {/* Button Bar */}
        <div className="bg-white shadow-md rounded-lg p-4 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={togleState}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md"
          >
            State
          </button>

          <button
            type="button"
            onClick={togleCity}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md"
          >
            City
          </button>

          <button
            type="button"
            onClick={togleProductCatg}
            className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-md"
          >
            Product Category
          </button>

          <button
            type="button"
            onClick={togleVendor}
            className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-md"
          >
            Vendor
          </button>

          <button
            type="button"
            onClick={togleBill}
            className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-md"
          >
            Bill
          </button>

          <button
            type="button"
            onClick={togleProductList}
            className="bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-md"
          >
            Product
          </button>

          <button
            type="button"
            onClick={togleCustomerList}
            className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-md"
          >
            Customer
          </button>

          <button
            type="button"
            onClick={LogOutButtonClick}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md"
          >
            Logout
          </button>
        </div>

        {/* Render Sections Conditionally */}
        <div className="mt-6">
          {isstateshow && <StateMgt />}
          {iscityshow && <CityMgt />}
          {ispcatgshow && <ProductCatgMgt />}
          {isvendorshow && <VendorMgt />}
          {isbillshow && <ShowBills />}
          {isproductlistshow && <ProductList />}
          {iscustomershow && <CustomerMgt />}
        </div>
      </div>
    </div>
  );
}

export default AdminHome;
