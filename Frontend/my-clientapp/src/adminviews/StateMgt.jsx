import React, { useEffect, useState } from "react";
import axios from "axios";

const StateMgt = () => {
  const [stid, setStId] = useState();
  const [stname, setStName] = useState();
  const [status, setStatus] = useState();
  const [stlist, setStList] = useState([]);
  const handleStidText = (evt) => {
    setStId(evt.target.value);
  };

  const handleStNameText = (evt) => {
    setStName(evt.target.value);
  };
  const handleStatusText = (evt) => {
    setStatus(evt.target.value);
  };

  const handleSaveButton = () => {
    var obj = {
      StId: stid,
      StName: stname,
      Status: status,
    };
    axios
      .post("http://localhost:9669/state/save", obj)
      .then((res) => {
        alert(res.data);
      })
      .catch((err) => {
        alert(err);
      });
  };
  //Search State
  const handleSearchButton = () => {
    axios
      .get("http://localhost:9669/state/search/" + stid)
      .then((res) => {
        if (res.data.StId !== undefined) {
          setStId(res.data.StId);
          setStName(res.data.StName);
          setStatus(res.data.status);
        } else {
          alert("Data Not Found");
        }
      })
      .catch((err) => {
        alert(err);
      });
  };
  //update state
  const handleUpdateButton = () => {
    var obj = {
      StId: stid,
      StName: stname,
      Status: status,
    };
    axios
      .put("http://localhost:9669/state/update", obj)
      .then((res) => {
        alert(res.data);
      })
      .catch((err) => {
        alert(err);
      });
  };
  const handleDeleteButton = () => {
    axios
      .delete("http://localhost:9669/state/delete/" + stid)
      .then((res) => {
        alert(res.data);
      })
      .catch((err) => {
        alert(err);
      });
  };
  const handleShowAllButton = () => {
    axios
      .get("http://localhost:9669/state/show")
      .then((res) => {
        setStList(res.data);
      })
      .catch((err) => {
        alert(err);
      });
  };
  useEffect(() => {
    axios
      .get("http://localhost:9669/state/show")
      .then((res) => {
        setStId(res.data.length + 1);
      })
      .catch((err) => {
        alert(err);
      });
  }, []);
  return (
    <div className="p-6 md:p-10 bg-white shadow-lg rounded-xl max-w-4xl mx-auto my-10">
      <h2 className="text-2xl font-bold text-white bg-green-600 px-4 py-2 rounded-t-lg mb-6">
        Manage State
      </h2>

      {/* Form Inputs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div>
          <label className="block font-medium text-gray-700 mb-1">
            State Code
          </label>
          <input
            type="number"
            onChange={handleStidText}
            value={stid}
            className="w-full border border-gray-300 rounded-lg p-2"
          />
        </div>

        <div>
          <label className="block font-medium text-gray-700 mb-1">
            Province Name
          </label>
          <input
            type="text"
            onChange={handleStNameText}
            value={stname}
            className="w-full border border-gray-300 rounded-lg p-2"
          />
        </div>

        <div>
          <label className="block font-medium text-gray-700 mb-1">Status</label>
          <select
            onChange={handleStatusText}
            className="w-full border border-gray-300 rounded-lg p-2"
          >
            <option value="">Select</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-4 mb-10">
        <button
          onClick={handleSaveButton}
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg"
        >
          Save
        </button>
        <button
          onClick={handleSearchButton}
          className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg"
        >
          Search
        </button>
        <button
          onClick={handleUpdateButton}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
        >
          Update
        </button>
        <button
          onClick={handleDeleteButton}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
        >
          Delete
        </button>
        <button
          onClick={handleShowAllButton}
          className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg"
        >
          Show
        </button>
      </div>

      {/* List Table */}
      <h4 className="text-xl font-semibold text-gray-800 mb-4">
        List of Provinces
      </h4>
      <table className="w-full text-left text-gray-800 border border-gray-300 rounded-xl overflow-hidden">
        <thead className="bg-yellow-100 text-gray-700">
          <tr>
            <th className="p-3 border">State Code</th>
            <th className="p-3 border">Province Name</th>
            <th className="p-3 border">Status</th>
          </tr>
        </thead>
        <tbody>
          {stlist.map((item, index) => (
            <tr key={index} className="even:bg-gray-50">
              <td className="p-3 border">{item.StId}</td>
              <td className="p-3 border">{item.StName}</td>
              <td className="p-3 border">
                {item.Status === "Active" ? (
                  <span className="text-green-600 font-medium">Active</span>
                ) : (
                  <span className="text-red-600 font-medium">Inactive</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StateMgt;
