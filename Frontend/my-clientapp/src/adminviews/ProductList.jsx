import React, { useEffect, useState } from "react";
import axios from "axios";
import ReactDOM from "react-dom/client";
import Bill from "../customerviews/Bill";

function ProductList(props) {
  const [itemcount, setItemCount] = useState(0);
  const [selitems, setSelItems] = useState([]);
  const [pcatglist, setPCatgList] = useState([]);
  const [plist, setPList] = useState([]);
  const [vlist, setVList] = useState([]);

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
        // alert(pcatglist);
        setPCatgList(res.data);
      })
      .catch((err) => {
        alert(err);
      });
    //get Vender
    axios
      .get("http://localhost:9669/vendor/getvendorcount")
      .then((res) => {
        setVList(res.data);
      })
      .catch((err) => {
        alert(err);
      });
  }, []);

  const handleActiveButton = (evt) => {
    var pid = parseInt(evt);
    var status = "Active";
    axios
      .put(
        "http://localhost:9669/product/updateproductstatus/" +
          pid +
          "/" +
          status
      )
      .then((res) => {
        alert("Product Status Updated");
      })
      .catch((err) => {
        alert(err);
      });
  };
  const handleInactiveButton = (evt) => {
    var pid = parseInt(evt);
    var status = "Inactive";
    axios
      .put(
        "http://localhost:9669/product/updateproductstatus/" +
          pid +
          "/" +
          status
      )
      .then((res) => {
        alert("Product Status Updated");
      })
      .catch((err) => {
        alert(err);
      });
  };
  const handleCheckOutButton = () => {
    alert("Hello");
    if (selitems.length <= 0) {
      alert("Please Buy Some Product");
    } else {
      const root = ReactDOM.createRoot(document.getElementById("root"));
      var ccid = props.data;
      var obj = {
        selitems: selitems,
        cid: ccid,
      };
      root.render(<Bill date={obj}></Bill>);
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
  const handleSearchByVendor = (evt) => {
    if (evt.target.value > 0) {
      axios
        .get(
          "http://localhost:9669/product/showproductbyvendor/" +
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
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
        Product Management
      </h2>

      {/* Filters */}
      <div className="flex flex-col md:flex-row justify-center gap-6 mb-10">
        <div>
          <label className="block mb-1 text-gray-700 font-medium">
            Filter by Category
          </label>
          <select
            onChange={handleSearch}
            className="w-full md:w-60 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
          >
            <option value="0">All</option>
            {pcatglist.map((pcatgitem) => (
              <option key={pcatgitem.PCatgId} value={pcatgitem.PCatgId}>
                {pcatgitem.PCatgName}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block mb-1 text-gray-700 font-medium">
            Filter by Vendor
          </label>
          <select
            onChange={handleSearchByVendor}
            className="w-full md:w-60 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
          >
            <option value="0">All</option>
            {vlist.map((vitem) => (
              <option key={vitem.Vid} value={vitem.Vid}>
                {vitem.VendorName}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Product Cards */}
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {plist.map((item, index) => {
          const category = pcatglist.find(
            (citem) => item.pcatgid === citem.PCatgId
          );

          return (
            <div
              key={index}
              className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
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
                  Category: {category ? category.PCatgName : "Unknown"}
                </p>
                <p className="mt-2 text-gray-700">
                  <span className="line-through text-red-500 mr-2">
                    ₹{item.pprice}
                  </span>
                  <span className="font-bold text-green-600">
                    ₹{item.oprice}
                  </span>
                </p>
                <p className="text-sm mt-1 text-gray-500">
                  Status: {item.status}
                </p>

                <div className="flex justify-between mt-4">
                  <button
                    onClick={() => handleActiveButton(item.pid)}
                    className="bg-green-500 text-white px-3 py-1 rounded-md text-sm hover:bg-green-600"
                  >
                    Active
                  </button>
                  <button
                    onClick={() => handleInactiveButton(item.pid)}
                    className="bg-red-500 text-white px-3 py-1 rounded-md text-sm hover:bg-red-600"
                  >
                    Inactive
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ProductList;
