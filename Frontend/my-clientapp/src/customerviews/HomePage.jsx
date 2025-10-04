// pages/Home.jsx
import React from "react";
import { ShoppingCart } from "lucide-react";

const Home = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-yellow-50 py-20 px-6 md:px-20 flex flex-col lg:flex-row items-center justify-between gap-10">
        <div className="max-w-xl">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6">
            Welcome to <span className="text-yellow-500"> Shopsy</span>
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Discover the best deals on electronics, fashion, and more. Shop your
            favorites today at unbeatable prices!
          </p>
          <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 text-lg transition">
            <ShoppingCart size={20} />
            Start Shopping
          </button>
        </div>
        <img
          src="https://img.freepik.com/fotos-premium/delivery-man-concept-online-order-tracking-delivery-home-and-officeillustration_837518-5723.jpg"
          alt="Shopping Banner"
          className="w-full max-w-md"
        />
      </section>

      {/* Featured Products Section
      <section className="py-16 px-6 md:px-20">
        <h2 className="text-3xl font-bold text-gray-800 mb-10 text-center">
          Featured Products
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-lg transition"
            >
              <img
                src={`https://source.unsplash.com/random/300x200?product-${item}`}
                alt="Product"
                className="w-full h-52 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-700">
                  Product Title {item}
                </h3>
                <p className="text-yellow-500 font-bold mt-2">$49.99</p>
                <button className="mt-4 w-full bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded-lg transition">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section> */}

      {/* About Section */}
      <section className="bg-gray-100 py-16 px-6 md:px-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            Why Shop with Us?
          </h2>
          <p className="text-gray-600 text-lg">
            At <span className="font-semibold text-yellow-500">Shopsy</span>, we
            combine great prices, fast delivery, and amazing customer service to
            give you the ultimate shopping experience. We're committed to
            quality and convenience.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;
