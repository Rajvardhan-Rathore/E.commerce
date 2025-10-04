import React, { useState, useEffect } from "react";
import axios from "axios";
import { parse } from "cookie";

function ShowBills() {
  const [custlist, setCustList] = useState([]);
  const [billdetailslist, setBillDetailsList] = useState([]);
  const [plist, setPList] = useState([]);
  var pname = "";
  var oprice = 0;
  var total = 0;
  var picname = "";
  const [prevbillid, setPrevBillId] = useState(0);
  var prbid = 0;
  var k = true;
  // const[count , setCount]=useState(0)
  var count = 0;

  useEffect(() => {
    //get customer from db
    axios
      .get("http://localhost:9669/customer/getcustomerlist")
      .then((res) => {
        setCustList(res.data);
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
    //get total amount from db
    axios
      .get("http://localhost:9669/paymentdetails/showpaymentdetails")
      .then((res) => {
        // setBillDetailsList(res.data)
        //setPList(res.data)
      })
      .catch((err) => {
        alert(err);
      });
  }, []);

  const handleCustomerSelect = (evt) => {
    //alert(evt.target.value)
    axios
      .get("http://localhost:9669/bill/billshow/" + evt.target.value)
      .then((res) => {
        setBillDetailsList(res.data);
        // setprevbillid(res.data[0].billid)
        setPrevBillId(res.data[0].billid);
        prbid = res.data[0].billid;
        // alert(prbid)
        alert("First Bill ID" + res.data[0].billid + "k=" + k);
      })
      .catch((err) => {
        alert(err);
      });
  };
  return (
    <div className="p-6">
      <div className="max-w-6xl mx-auto bg-white shadow-md rounded-lg p-6">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Bill List - Admin View
        </h2>

        {/* Customer Dropdown */}
        <div className="mb-6 flex items-center justify-center">
          <label className="mr-4 text-lg font-medium text-gray-700">
            Customer:
          </label>
          <select
            onClick={handleCustomerSelect}
            className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500"
          >
            {custlist.map((item) => (
              <option key={item.Cid} value={item.Cid}>
                {item.CustomerName} ({item.Cid})
              </option>
            ))}
          </select>
        </div>

        {/* Bills Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 text-sm text-left border rounded-lg">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2">Bill ID</th>
                <th className="px-4 py-2">Customer ID</th>
                <th className="px-4 py-2">Bill Date</th>
                <th className="px-4 py-2">Product Name</th>
                <th className="px-4 py-2">Offer Price</th>
                <th className="px-4 py-2">Product Image</th>
                <th className="px-4 py-2">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {billdetailslist.map((bitem, index) => {
                let pname = "";
                let oprice = 0;
                let picname = "";

                plist.forEach((pitem) => {
                  if (bitem.pid === pitem.pid) {
                    if (bitem.billid !== prbid) {
                      prbid = bitem.billid;
                      total = 0;
                      k = true;
                    } else {
                      k = false;
                    }
                    pname = pitem.pname;
                    oprice = pitem.oprice;
                    total += parseInt(pitem.oprice);
                    picname = pitem.ppicname;
                  }
                });

                return (
                  <tr key={index} className="bg-beige text-black">
                    <td className="px-4 py-3">{bitem.billid}</td>
                    <td className="px-4 py-3">{bitem.cid}</td>
                    <td className="px-4 py-3">{bitem.billdate}</td>
                    <td className="px-4 py-3">{pname}</td>
                    <td className="px-4 py-3">${oprice}</td>
                    <td className="px-4 py-3">
                      <img
                        src={`http://localhost:9669/product/getproductimage/${picname}`}
                        alt="Product"
                        className="w-24 h-24 object-cover rounded-md"
                      />
                    </td>
                    <td className="px-4 py-3 font-semibold">
                      {k === true ? "" : `$${total}`}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ShowBills;
//http://localhost:9669/bill/billshowid/1001
