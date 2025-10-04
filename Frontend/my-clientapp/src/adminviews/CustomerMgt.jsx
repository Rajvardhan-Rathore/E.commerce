import React, { useState, useEffect } from "react";
import axios from "axios";

const CustomerMgt = () => {
  const [customerlist, setCustomerList] = useState([]);
  useEffect(() => {
    axios
      .get("http://localhost:9669/customer/getcustomercount")
      .then((res) => {
        setCustomerList(res.data);
      })
      .catch((err) => {
        alert(err);
      });
  }, []);
  const handleActiveButton = (cid) => {
    var email = "";
    axios
      .get("http://localhost:9669/customer/getcustomerdetails/" + cid)
      .then((res) => {
        email = res.data.CEmail;
        alert("Customer Email = " + email);
        var newstatus = "Active";
        axios
          .put(
            "http://localhost:9669/customer/customermanage/" +
              cid +
              "/" +
              newstatus
          )
          .then((res) => {
            alert(res.data);
            var mailto = email;
            var subject = "Login Activation";
            var message =
              "Your Id is successfully activated by Admin.Now you can Login.";
            axios
              .post(
                "http://localhost:9669/emailactivation/sendmails/" +
                  mailto +
                  "/" +
                  subject +
                  "/" +
                  message
              )
              .then((res) => {
                alert(res.data);
              })
              .catch((err) => {
                alert(err);
              });
          })
          .catch((err) => {
            alert(err);
          });
      })
      .catch((err) => {
        alert(err);
      });
  };
  const handleInactiveButton = (cid) => {
    var email = "";
    axios
      .get("http://localhost:9669/customer/getcustomerdetails/" + cid)
      .then((res) => {
        email = res.data.CEmail;
        alert("Customer Email:" + email);

        var newstatus = "Inactive";
        axios
          .put(
            "http://localhost:9669/customer/customermanage/" +
              cid +
              "/" +
              newstatus
          )
          .then((res) => {
            alert(res.data);
            var mailto = email;
            var subject = "Logim Deactivation";
            var message =
              "your ID is Successfully Deactivated By Admin now you can not Login";

            axios
              .post(
                "http://localhost:9669/emailactivation/sendemails/" +
                  mailto +
                  "/" +
                  subject +
                  "/" +
                  message
              )
              .then((res) => {
                alert(res.data);
              })
              .catch((err) => {
                alert(err);
              });
          })
          .catch((err) => {
            alert(err);
          });
      })
      .catch((err) => {
        alert(err);
      });
  };

  return (
    <div className="p-6">
      <div className="max-w-5xl mx-auto bg-white rounded-lg shadow-md p-4">
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">
          Customer List
        </h2>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 border rounded-lg">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                  Customer ID
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                  Customer Name
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                  Status
                </th>
                <th className="px-6 py-3 text-center text-sm font-semibold text-gray-700">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {customerlist.map((item) => (
                <tr key={item.Cid}>
                  <td className="px-6 py-4 text-gray-700">{item.Cid}</td>
                  <td className="px-6 py-4 text-gray-700">
                    {item.CustomerName}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-2 py-1 text-sm rounded-full font-medium ${
                        item.Status === "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {item.Status}
                    </span>
                  </td>
                  <td className="px-6 py-4 flex gap-2 justify-center">
                    <button
                      type="button"
                      onClick={() => handleActiveButton(item.Cid)}
                      className="bg-green-500 hover:bg-green-600 text-white px-4 py-1 rounded-md text-sm"
                    >
                      Active
                    </button>
                    <button
                      type="button"
                      onClick={() => handleInactiveButton(item.Cid)}
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-md text-sm"
                    >
                      Inactive
                    </button>
                  </td>
                </tr>
              ))}
              {customerlist.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center py-6 text-gray-500">
                    No customers found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CustomerMgt;
