// // import React from "react";
// // import { BrowserRouter as Router, Link, Routes, Route } from "react-router-dom";
// // import AdminReg from "./adminviews/AdminReg";
// // import CustomerReg from "./customerviews/CustomerReg";
// // import VendorLogin from "./vendorviews/VendorLogin";
// // import VendorReg from "./vendorviews/VendorReg";
// // import CustomerMain from "./customerviews/CustomerMain";
// // import AdminMain from "./adminviews/AdminMain";
// // import CustomerLogin from "./customerviews/CustomerLogin";
// // import AdminHome from "./adminviews/AdminHome";
// // import VendorMain from "./vendorviews/VendorMain";
// // // import "./index.css";

// // const MainPage = () => {
// //   return (
// //     <div className="App">
// //       {/* <img src={mainpic} height={100} width={100} /> */}
// //       <Router>
// //         <nav>
// //           <Link to="adminmain">Admin</Link>
// //           <span></span>
// //           <Link to="customermain">Customer</Link>
// //           <span></span>
// //           <Link to="vendormain">Vendor</Link>
// //           <span></span>
// //         </nav>
// //         <Routes>
// //           <Route path="/adminmain" element={<AdminMain />} />
// //           <Route path="adminlogin" element={<AdminHome />} />
// //           <Route path="adminreg" element={<AdminReg />} />
// //           <Route path="/customermain" element={<CustomerMain />} />
// //           <Route path="customerlogin" element={<CustomerLogin />} />
// //           <Route path="customereg" element={<CustomerReg />} />
// //           <Route path="/vendormain" element={<VendorMain />} />
// //           <Route path="vendorlogin" element={<VendorLogin />} />
// //           <Route path="vendorreg" element={<VendorReg />} />
// //         </Routes>
// //       </Router>
// //     </div>
// //   );
// // };

// // export default MainPage;
// import React from "react";
// import { BrowserRouter as Router, Link, Routes, Route } from "react-router-dom";
// import AdminReg from "./adminviews/AdminReg";
// import CustomerReg from "./customerviews/CustomerReg";
// import VendorLogin from "./vendorviews/VendorLogin";
// import VendorReg from "./vendorviews/VendorReg";
// import CustomerMain from "./customerviews/CustomerMain";
// import AdminMain from "./adminviews/AdminMain";
// import CustomerLogin from "./customerviews/CustomerLogin";
// import AdminHome from "./adminviews/AdminHome";
// import VendorMain from "./vendorviews/VendorMain";

// const MainPage = () => {
//   return (
//     <div className="App">
//       <Router>
//         <nav>
//           <Link to="/adminmain">Admin</Link>
//           <span> | </span>
//           <Link to="/customermain">Customer</Link>
//           <span> | </span>
//           <Link to="/vendormain">Vendor</Link>
//         </nav>

//         <Routes>
//           {/* Admin Routes */}
//           <Route path="/adminmain" element={<AdminMain />}>
//             <Route path="adminlogin" element={<AdminHome />} />
//             <Route path="adminreg" element={<AdminReg />} />
//           </Route>

//           {/* Customer Routes */}
//           <Route path="/customermain" element={<CustomerMain />}>
//             <Route path="customerlogin" element={<CustomerLogin />} />
//             <Route path="customerreg" element={<CustomerReg />} />
//           </Route>

//           {/* Vendor Routes */}
//           <Route path="/vendormain" element={<VendorMain />}>
//             <Route path="vendorlogin" element={<VendorLogin />} />
//             <Route path="vendorreg" element={<VendorReg />} />
//           </Route>
//         </Routes>
//       </Router>
//     </div>
//   );
// };

// export default MainPage;
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./navbar";
import VendorLogin from "./vendorviews/VendorLogin";
import VendorReg from "./vendorviews/VendorReg";
import AdminLogin from "./adminviews/AdminLogin";
import AdminReg from "./adminviews/AdminReg";
import VendorHome from "./vendorviews/VendorHome";
import AdminHome from "./adminviews/AdminHome";
// Add others like Home, Products, etc.

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />

        {/* Login routes */}
        <Route path="/login/vendor" element={<VendorLogin />} />
        <Route path="/login/admin" element={<AdminLogin />} />

        {/* Register routes */}
        <Route path="/register/vendor" element={<VendorReg />} />
        <Route path="/register/admin" element={<AdminReg />} />

        {/* Home routes after login */}
        <Route path="/vendor/home" element={<VendorHome />} />
        <Route path="/admin/home" element={<AdminHome />} />
      </Routes>
    </Router>
  );
}

export default App;
