import React, { useState } from "react";
import { ShoppingCart, User, Menu, X, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [registerDropdown, setRegisterDropdown] = useState(false);
  const [loginDropdown, setLoginDropdown] = useState(false);

  return (
    <nav className="w-full bg-white shadow-md sticky top-0 z-50">
      <div className="flex justify-between items-center px-6 md:px-10 py-4">
        <div className="text-3xl font-bold text-yellow-500 tracking-wide">
          Shopsy
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex gap-8 items-center text-lg font-medium">
          <Link
            to="/"
            className="text-gray-700 hover:text-yellow-500 transition-colors duration-200"
          >
            Home
          </Link>
          <Link
            to="/products"
            className="text-gray-700 hover:text-yellow-500 transition-colors duration-200"
          >
            Products
          </Link>

          {/* Register Dropdown */}
          <div className="relative group cursor-pointer">
            <div className="flex items-center gap-1 text-gray-700 hover:text-yellow-500 transition-colors duration-200">
              Register <ChevronDown className="w-4 h-4" />
            </div>
            <div className="absolute top-full left-0 bg-white shadow-lg rounded-md p-2 w-60 hidden group-hover:block z-50">
              {/* <Link
                to="/register/admin"
                className="block px-4 py-2 hover:bg-yellow-100 whitespace-nowrap"
              >
                Admin Registration
              </Link> */}
              <Link
                to="/register/vendor"
                className="block px-4 py-2 hover:bg-yellow-100 whitespace-nowrap"
              >
                Vendor Registration
              </Link>
              <Link
                to="/register/user"
                className="block px-4 py-2 hover:bg-yellow-100 whitespace-nowrap"
              >
                Customer Registration
              </Link>
            </div>
          </div>

          {/* Login Dropdown */}
          <div className="relative group cursor-pointer">
            <div className="flex items-center gap-1 text-gray-700 hover:text-yellow-500 transition-colors duration-200">
              Login <ChevronDown className="w-4 h-4" />
            </div>
            <div className="absolute top-full left-0 bg-white shadow-lg rounded-md p-2 w-60 hidden group-hover:block z-50">
              <Link
                to="/login/admin"
                className="block px-4 py-2 hover:bg-yellow-100 whitespace-nowrap"
              >
                Admin Login
              </Link>
              <Link
                to="/login/vendor"
                className="block px-4 py-2 hover:bg-yellow-100 whitespace-nowrap"
              >
                Vendor Login
              </Link>
              <Link
                to="/login/user"
                className="block px-4 py-2 hover:bg-yellow-100 whitespace-nowrap"
              >
                Customer Login
              </Link>
            </div>
          </div>
        </div>

        {/* Icons */}
        <div className="hidden lg:flex gap-4">
          <ShoppingCart className="w-6 h-6 text-gray-700 hover:text-yellow-500 cursor-pointer" />
          <User className="w-6 h-6 text-gray-700 hover:text-yellow-500 cursor-pointer" />
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden">
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden px-6 pb-4 flex flex-col gap-3 text-gray-700 font-medium text-base bg-white shadow-md">
          <Link
            to="/"
            className="hover:text-yellow-500"
            onClick={() => setMobileMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            to="/products"
            className="hover:text-yellow-500"
            onClick={() => setMobileMenuOpen(false)}
          >
            Products
          </Link>

          {/* Mobile Register Dropdown */}
          <div>
            <button
              onClick={() => setRegisterDropdown(!registerDropdown)}
              className="flex items-center gap-1"
            >
              Register <ChevronDown className="w-4 h-4" />
            </button>
            {registerDropdown && (
              <div className="ml-4 mt-2 flex flex-col gap-2">
                <Link
                  to="/register/admin"
                  className="whitespace-nowrap"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Admin Registration
                </Link>
                {/* <Link
                  to="/register/vendor"
                  className="whitespace-nowrap"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Vendor Registration
                </Link> */}
                <Link
                  to="/register/user"
                  className="whitespace-nowrap"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  User Registration
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Login Dropdown */}
          <div>
            <button
              onClick={() => setLoginDropdown(!loginDropdown)}
              className="flex items-center gap-1"
            >
              Login <ChevronDown className="w-4 h-4" />
            </button>
            {loginDropdown && (
              <div className="ml-4 mt-2 flex flex-col gap-2">
                <Link
                  to="/login/admin"
                  className="whitespace-nowrap"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Admin Login
                </Link>
                <Link
                  to="/login/vendor"
                  className="whitespace-nowrap"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Vendor Login
                </Link>
                <Link
                  to="/login/user"
                  className="whitespace-nowrap"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  User Login
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
