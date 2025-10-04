import React, { useState, useEffect } from "react";
import axios from "axios";

function ProductCatg() {
  const [pcatgid, setPCatgId] = useState();
  const [pcatgname, setPCatgName] = useState();

  const handlePCatgName = (evt) => {
    setPCatgName(evt.target.value);
  };
  useEffect(() => {
    axios
      .get("http://localhost:9669/productcatg/show")
      .then((res) => {
        setPCatgId(res.data.length + 1); //this code will get product category ID Automatically
      })
      .catch((err) => {
        alert(err);
      });
  });
  const handleSaveButton = () => {
    var obj = {
      PCatgId: pcatgid,
      PCatgName: pcatgname,
    };
    axios
      .post("http://localhost:9669/productcatg/save", obj)
      .then((res) => {
        alert(res.data);
      })
      .catch((err) => {
        alert(err);
      });
  };
  return (
    <div className="max-w-md mx-auto mt-10 bg-white shadow-md rounded-md overflow-hidden">
      <h4 className="bg-green-600 text-white text-center text-xl font-semibold py-3">
        Manage Product Category
      </h4>
      <div className="p-6">
        <table className="w-full text-gray-700 text-base space-y-4">
          <tbody>
            <tr className="mb-4">
              <td className="py-2 font-medium">Product Category ID</td>
              <td className="py-2">{pcatgid}</td>
            </tr>
            <tr className="mb-4">
              <td className="py-2 font-medium">Product Category Name</td>
              <td className="py-2">
                <input
                  type="text"
                  onChange={handlePCatgName}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
              </td>
            </tr>
            <tr>
              <td colSpan="2" className="text-center pt-4">
                <button
                  type="submit"
                  onClick={handleSaveButton}
                  className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 px-6 rounded-md transition-colors duration-200"
                >
                  Save
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
export default ProductCatg;
