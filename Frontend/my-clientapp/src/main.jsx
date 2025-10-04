import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css"; // or './App.css' if that’s your file

import "./index.css";
import Navbar from "./Navbar.jsx";

// Main Pages
import HomePage from "./customerviews/HomePage.jsx";
import MainPage from "./MainPage.jsx";

// Admin Views
import AdminLogin from "./adminviews/AdminLogin.jsx";
import AdminReg from "./adminviews/AdminReg.jsx";
import AdminHome from "./adminviews/AdminHome.jsx";
import AdminMain from "./adminviews/AdminMain.jsx";
import ProductCatg from "./adminviews/ProductCatg.jsx";
import StateMgt from "./adminviews/StateMgt.jsx";
import CityMgt from "./adminviews/CityMgt.jsx";
import CustomerMgt from "./adminviews/CustomerMgt.jsx";

// Vendor Views
import VendorReg from "./vendorviews/VendorReg.jsx";
import VendorLogin from "./vendorviews/VendorLogin.jsx";
import VendorMain from "./vendorviews/VendorMain.jsx";

// Customer Views
import CustomerReg from "./customerviews/CustomerReg.jsx";
import CustomerLogin from "./customerviews/CustomerLogin.jsx";
import CustomerHome from "./customerviews/CustomerHome.jsx";
import CustomerMain from "./customerviews/CustomerMain.jsx";
import Bill from "./customerviews/Bill.jsx";

// Product Views
import Product from "./productviews/Product.jsx";
import ProductList from "./productviews/ProductList.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <MainPage /> */}
    <Router>
      <div className="w-full min-h-screen">
        <Navbar />
        <Routes>
          {/* Main Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/main" element={<MainPage />} />

          {/* Admin Routes */}
          <Route path="/register/admin" element={<AdminReg />} />
          <Route path="/login/admin" element={<AdminLogin />} />
          <Route path="/admin/home" element={<AdminHome />} />
          <Route path="/admin/main" element={<AdminMain />} />
          <Route path="/admin/product-categories" element={<ProductCatg />} />
          <Route path="/admin/states" element={<StateMgt />} />
          <Route path="/admin/cities" element={<CityMgt />} />
          <Route path="/admin/customers" element={<CustomerMgt />} />

          {/* Vendor Routes */}
          <Route path="/register/vendor" element={<VendorReg />} />
          <Route path="/login/vendor" element={<VendorLogin />} />
          <Route path="/vendor/main" element={<VendorMain />} />

          {/* Customer Routes */}
          <Route path="/register/user" element={<CustomerReg />} />
          <Route path="/login/user" element={<CustomerLogin />} />
          <Route path="/customer/home" element={<CustomerHome />} />
          <Route path="/customer/bill" element={<Bill />} />
          <Route path="/customer/main" element={<CustomerMain />} />

          {/* Product Routes */}
          <Route path="/products" element={<ProductList />} />
          <Route path="/products/new" element={<Product />} />
        </Routes>
      </div>
    </Router>
  </StrictMode>
);
