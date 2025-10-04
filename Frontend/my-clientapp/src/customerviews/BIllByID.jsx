import React, { useEffect, useState } from "react";
import axios from "axios";

function BillByID(props) {
  const [billidlist, setBillIdList] = useState([]);
  const [billdetailslist, setBillDetailsList] = useState([]);
  const [plist, setPList] = useState();
  var pname = "";
  var oprice = 0;
  var total = 0;
  var picname = "";
  useEffect(() => {
    //get bill id from db
    axios
      .get("http://localhost:9669/bill/billshowbillids/" + props.data)
      .then((res) => {
        setBillIdList(res.data);
      })
      .catch((err) => {
        alert(err);
      });
    //get product details from db
    axios
      .get("http://localhost:9669/product/showproduct")
      .then((res) => {
        setPList(res.data);
      })
      .catch((err) => {
        alert(err);
      });
  }, []);

  const handleBillSelect = (evt) => {
    //alert(evt.target.value);
    axios
      .get("http://localhost:9669/bill/showbillbyid/" + evt.target.value)
      .then((res) => {
        setBillDetailsList(res.data);
      })
      .catch((err) => {
        alert(err);
      });
  };
  return (
    <div className="container mx-auto p-4">
      <div className="bg-white shadow-md rounded-lg p-6">
        <h2 className="text-2xl font-semibold text-gray-800 text-center mb-4">
          Customer Details
        </h2>
        <div className="mb-6">
          <p className="text-lg text-gray-700">
            <span className="font-medium">Customer ID:</span> {props.data}
          </p>
        </div>

        <div className="mb-6">
          <label
            className="block text-gray-700 font-medium mb-2"
            htmlFor="billId"
          >
            Bill ID
          </label>
          <select
            id="billId"
            onChange={handleBillSelect}
            className="block w-full bg-gray-100 border border-gray-300 rounded-lg py-2 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {billidlist.map((item, index) => (
              <option key={index} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-300 rounded-lg overflow-hidden">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="py-3 px-4 text-left text-sm font-medium uppercase tracking-wider">
                  Bill ID
                </th>
                <th className="py-3 px-4 text-left text-sm font-medium uppercase tracking-wider">
                  Customer ID
                </th>
                <th className="py-3 px-4 text-left text-sm font-medium uppercase tracking-wider">
                  Bill Date
                </th>
                <th className="py-3 px-4 text-left text-sm font-medium uppercase tracking-wider">
                  Product Name
                </th>
                <th className="py-3 px-4 text-left text-sm font-medium uppercase tracking-wider">
                  Price
                </th>
                <th className="py-3 px-4 text-left text-sm font-medium uppercase tracking-wider">
                  Product Image
                </th>
              </tr>
            </thead>
            <tbody className="text-gray-600">
              {billdetailslist.map((bitem, index) => {
                let pname = "";
                let oprice = 0;
                let picname = "";
                plist.forEach((pitem) => {
                  if (bitem.pid === pitem.pid) {
                    pname = pitem.pname;
                    oprice = pitem.oprice;
                    picname = pitem.ppicname;
                  }
                });
                return (
                  <tr
                    key={index}
                    className="border-t hover:bg-gray-50 transition"
                  >
                    <td className="py-3 px-4">{bitem.billid}</td>
                    <td className="py-3 px-4">{bitem.cid}</td>
                    <td className="py-3 px-4">{bitem.billdate}</td>
                    <td className="py-3 px-4">{pname}</td>
                    <td className="py-3 px-4">₹{oprice}</td>
                    <td className="py-3 px-4">
                      <img
                        src={`http://localhost:9669/product/getproductimage/${picname}`}
                        alt={pname}
                        className="w-16 h-16 object-cover rounded-md border"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="mt-6 text-right">
          <p className="text-lg text-gray-800 font-semibold">Total: ₹{total}</p>
        </div>
      </div>
    </div>
  );
}

export default BillByID;
