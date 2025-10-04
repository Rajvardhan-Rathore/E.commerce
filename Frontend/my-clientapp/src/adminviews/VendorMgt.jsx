import React, { useEffect, useState } from "react";
import axios from "axios";
function VendorMgt() {
  const [vendorlist, setVendorList] = useState([]);
  useEffect(() => {
    axios
      .get("http://localhost:9669/vendor/getvendorcount")
      .then((res) => {
        setVendorList(res.data);
      })
      .catch((err) => {
        alert(err);
      });
  }, []);
  const handleActivebutton = (vid) => {
    var newstatus = "Active";
    axios
      .put("http://localhost:9669/vendor/vendormanage/" + vid + "/" + newstatus)
      .then((res) => {
        alert(res.data);
      })
      .catch((err) => {
        alert(err);
      });
  };
  const handleInactiveButton = (vid) => {
    var newstatus = "Inactive";
    axios
      .put("http://localhost:9669/vendor/vendormanage/" + vid + "/" + newstatus)
      .then((res) => {
        alert(res.data);
      })
      .catch((err) => {
        alert(err);
      });
  };
  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto bg-white shadow-md rounded-lg p-6">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Vendor List
        </h2>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-300 text-sm text-left border rounded-lg text-gray-800">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="px-4 py-2">Vendor ID</th>
                <th className="px-4 py-2">Vendor Name</th>
                <th className="px-4 py-2">Status</th>
                <th className="px-4 py-2">Activate</th>
                <th className="px-4 py-2">Deactivate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {vendorlist.map((item) => (
                <tr key={item.Vid} className="bg-white">
                  <td className="px-4 py-3">{item.Vid}</td>
                  <td className="px-4 py-3">{item.VendorName}</td>
                  <td className="px-4 py-3">{item.Status}</td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => handleActivebutton(item.Vid)}
                      className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded"
                    >
                      Active
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => handleInactiveButton(item.Vid)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                    >
                      Inactive
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default VendorMgt;
