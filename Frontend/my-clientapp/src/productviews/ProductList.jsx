import React, { useEffect, useState } from "react";
import axios from "axios";
import cart from "./cart.jpg";
import ReactDOM from "react-dom/client";
import Bill from "../customerviews/Bill";

const ProductList = (props) => {
  const [itemcount, setItemCount] = useState(0);
  const [selitems, setSelItems] = useState([]);
  const [pcatglist, setPCatgList] = useState([]);
  const [plist, setPList] = useState([]);
  var cname = "";
  useEffect(() => {
    axios
      .get("http://localhost:9669/product/showproduct")
      .then((res) => {
        setPList(res.data);
      })
      .catch((err) => {
        alert(err);
      });
    axios
      .get("http://localhost:9669/productcatg/show")
      .then((res) => {
        setPCatgList(res.data);
      })
      .catch((err) => {
        alert(err);
      });
  }, []);

  const handleBuyButton = (evt) => {
    var pid = parseInt(evt);
    var status = "";
    axios
      .get("http://localhost:9669/product/showproductstatus/" + pid)
      .then((res) => {
        // status = "Active";
        status = res.data.status;
        // alert(status);
        if (status == "Active") {
          setItemCount(itemcount + 1);
          plist.map((item) => {
            if (item.pid == evt) {
              // setSelItems([...selitems, item]);
              selitems.push(item);
            }
          });
        } else {
          alert("Product Out of Stock");
        }
      })
      .catch((err) => {
        alert(err);
      });
  };

  const handleCheckoutButton = () => {
    if (selitems.length <= 0) {
      alert("Please Buy Some Product");
    } else {
      const root = ReactDOM.createRoot(document.getElementById("root"));
      var ccid = props.data;
      var obj = {
        selitems: selitems,
        cid: ccid,
      };
      root.render(<Bill data={obj}></Bill>);
    }
  };
  const handleSearch = (evt) => {
    if (evt.target.value > 0) {
      axios
        .get(
          "http://localhost:9669/product/showproductbycatgid/" +
            evt.target.value
        )
        .then((res) => {
          setPList(res.data);
        })
        .catch((err) => {
          alert(err);
        });
    } else {
      axios
        .get("http://localhost:9669/product/showproduct")
        .then((res) => {
          setPList(res.data);
        })
        .catch((err) => {
          alert(err);
        });
    }
  };
  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="flex justify-between items-center mb-6">
        <h4 className="text-lg font-semibold text-gray-800">
          Customer ID: <span className="text-green-600">{props.data}</span>
        </h4>
        <div className="flex items-center gap-3">
          <img src={cart} alt="Cart" className="h-8 w-8" />
          <span className="text-gray-700 font-medium">{itemcount}</span>
          <button
            onClick={handleCheckoutButton}
            className="bg-yellow-500 text-white px-4 py-1 rounded hover:bg-yellow-600 transition"
          >
            Checkout
          </button>
        </div>
      </div>

      {/* Category Filter */}
      <div className="mb-6">
        <label className="block font-medium text-gray-700 mb-2">
          Search by Category
        </label>
        <select
          onChange={handleSearch}
          className="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
        >
          <option value="0">All</option>
          {pcatglist.map((pcatgitem) => (
            <option key={pcatgitem.PCatgId} value={pcatgitem.PCatgId}>
              {pcatgitem.PCatgName}
            </option>
          ))}
        </select>
      </div>

      <h2 className="text-xl font-semibold text-white bg-green-600 px-4 py-2 rounded mb-4">
        Product List
      </h2>

      {/* Product Cards Grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {plist.map((item, index) => {
          const category = pcatglist.find(
            (citem) => citem.PCatgId === item.pcatgid
          );

          return (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition duration-300 overflow-hidden"
            >
              <img
                src={`http://localhost:9669/product/getproductimage/${item.ppicname}`}
                alt={item.pname}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800">
                  {item.pname}
                </h3>
                <p className="text-sm text-gray-600">
                  Category: {category ? category.PCatgName : "N/A"}
                </p>
                <p className="mt-2 text-gray-700">
                  <span className="line-through text-red-500 mr-2">
                    ₹{item.pprice}
                  </span>
                  <span className="font-bold text-green-600">
                    ₹{item.oprice}
                  </span>
                </p>
                <button
                  onClick={() => handleBuyButton(item.pid)}
                  className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
                >
                  Buy
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProductList;
