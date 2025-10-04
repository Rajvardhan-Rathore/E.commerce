import React, { useEffect, useState } from "react";
import axios from "axios";

const CityMgt = () => {
  const [ctid, setCtId] = useState();
  const [ctname, setCtName] = useState();
  const [stid, setStId] = useState();
  const [status, setStatus] = useState();
  const [stlist, setStList] = useState([]);
  const [ctlist, setCtList] = useState([]);
  var statename = " ";
  const handlectidText = (evt) => {
    setCtId(evt.target.value);
  };

  const handleCtNameText = (evt) => {
    setCtName(evt.target.value);
  };
  const handleStIdSelect = (evt) => {
    // alert(evt.target.value);
    setStId(evt.target.value);
  };
  const handleStatusText = (evt) => {
    setStatus(evt.target.value);
  };
  useEffect(() => {
    axios
      .get("http://localhost:9669/state/show")
      .then((res) => {
        setStList(res.data);
      })
      .catch((err) => {
        alert(err);
      });
  }, []);
  const handleAddNewButton = () => {
    axios
      .get("http://localhost:9669/city/getall")
      .then((res) => {
        setCtId(res.data.length + 1);
        setStatus(1);
      })
      .catch((err) => {
        alert(err);
      });
  };

  const handleSaveButton = () => {
    if (
      ctid == "" ||
      ctid == undefined ||
      ctname == "" ||
      ctname == undefined ||
      stid == "" ||
      stid == undefined
    ) {
      alert("Please Fill All Fields");
    }
    axios
      .get("http://localhost:9669/city/searchbyname/" + ctname)
      .then((res) => {
        if (res.data.ctname != undefined) {
          alert("city name already exists");
        } else {
          var obj = {
            ctid: ctid,
            ctname: ctname,
            stid: stid,
            status: status,
          };
          axios
            .post("http://localhost:9669/city/save", obj)
            .then((res) => {
              alert(res.data);
              setCtId(" ");
              setCtName(" ");
              setStId(" ");
              setStatus(" ");
            })
            .catch((err) => {
              alert(err);
            });
        }
      })
      .catch((err) => {
        alert(err);
      });
  };
  const handleShowAllButton = () => {
    axios
      .get("http://localhost:9669/city/getall")
      .then((res) => {
        setCtList(res.data);
      })
      .catch((err) => {
        alert(err);
      });
  };
  //Search State
  const handleSearchButton = () => {
    if (ctid != undefined && ctid != " ") {
      axios
        .get("http://localhost:9669/city/search/" + ctid)
        .then((res) => {
          if (res.data.stid !== undefined) {
            setCtId(res.data.ctid);
            setCtName(res.data.ctname);
            setStId(res.data.stid);
            setStatus(res.data.status);
          } else {
            alert("Data Not Found");
          }
        })
        .catch((err) => {
          alert(err);
        });
    }
  };
  //update state
  const handleUpdateButton = () => {
    if (
      ctid == "" ||
      ctid == undefined ||
      ctname == "" ||
      ctname == undefined ||
      stid == "" ||
      stid == undefined
    ) {
      alert("Please Fill All Fields");
      return;
    } else {
      var obj = {
        ctid: ctid,
        ctname: ctname,
        stid: stid,
        status: status,
      };
      axios
        .put("http://localhost:9669/city/update", obj)
        .then((res) => {
          alert(res.data);
          setCtId(" ");
          setCtName(" ");
          setStId(" ");
          setStatus(" ");
        })
        .catch((err) => {
          alert(err);
        });
    }
  };
  const handleDeleteButton = () => {
    if (ctid !== undefined && ctid !== " ") {
      axios
        .delete("http://localhost:9669/city/delete/" + ctid)
        .then((res) => {
          alert(res.data);
        })
        .catch((err) => {
          alert(err);
        });
    } else {
      alert("fill State ID to delete");
    }
  };

  useEffect(() => {
    axios
      .get("http://localhost:9669/city/show")
      .then((res) => {
        setCtId(res.data.length + 1);
      })
      .catch((err) => {
        alert(err);
      });
  }, []);
  return (
    <div className="p-6 md:p-10 bg-white shadow-lg rounded-xl max-w-5xl mx-auto my-10">
      <h2 className="text-2xl font-bold text-white bg-green-600 px-4 py-2 rounded-t-lg mb-6">
        Manage City
      </h2>

      {/* Form Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div>
          <label className="block font-medium text-gray-700 mb-1">
            City ID
          </label>
          <input
            type="number"
            onChange={handlectidText}
            value={ctid}
            className="w-full border border-gray-300 rounded-lg p-2"
          />
        </div>

        <div>
          <label className="block font-medium text-gray-700 mb-1">
            City Name
          </label>
          <input
            type="text"
            onChange={handleCtNameText}
            value={ctname}
            className="w-full border border-gray-300 rounded-lg p-2"
          />
        </div>

        <div>
          <label className="block font-medium text-gray-700 mb-1">
            State Name
          </label>
          <select
            onClick={handleStIdSelect}
            className="w-full border border-gray-300 rounded-lg p-2"
          >
            {stlist.map((item) => (
              <option value={item.StId} key={item.StId}>
                {item.StName}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block font-medium text-gray-700 mb-1">Status</label>
          <input
            type="text"
            onChange={handleStatusText}
            className="w-full border border-gray-300 rounded-lg p-2"
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="flex flex-wrap gap-4 mb-10">
        <button
          onClick={handleSaveButton}
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg"
        >
          Save
        </button>
        <button
          onClick={handleAddNewButton}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Add New
        </button>
        <button
          onClick={handleShowAllButton}
          className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg"
        >
          Show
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
      </div>

      {/* List Table */}
      <div>
        <h4 className="text-xl font-semibold text-gray-800 mb-4">
          List of Cities
        </h4>
        <table className="w-full text-left text-gray-800 border border-gray-300 rounded-xl overflow-hidden">
          <thead className="bg-yellow-100 text-gray-700">
            <tr>
              <th className="p-3 border">City ID</th>
              <th className="p-3 border">City Name</th>
              <th className="p-3 border">State Name</th>
              <th className="p-3 border">Status</th>
            </tr>
          </thead>
          <tbody>
            {ctlist.map((item, index) => {
              const matchedState = stlist.find((st) => st.StId === item.stid);
              return (
                <tr key={index} className="even:bg-gray-50">
                  <td className="p-3 border">{item.ctid}</td>
                  <td className="p-3 border">{item.ctname}</td>
                  <td className="p-3 border">
                    {matchedState?.StName || "Unknown"}
                  </td>
                  <td className="p-3 border">
                    {item.status === 1 ? (
                      <span className="text-green-600 font-medium">
                        Enabled
                      </span>
                    ) : (
                      <span className="text-red-600 font-medium">Disabled</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CityMgt;
