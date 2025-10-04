import React, { useEffect, useState } from "react";
import axios from "axios";

function CustomerReg() {
  const [cuserid, setCUserId] = useState();
  const [cuserpass, setCUserPass] = useState();
  const [customername, setCustomerName] = useState();
  const [stid, setStId] = useState();
  const [ctid, setCtId] = useState();
  const [caddress, setCAddress] = useState();
  const [ccontact, setCContact] = useState();
  const [cemail, setCEmail] = useState();
  const [cpicname, setCPicName] = useState();
  const [cid, setCId] = useState();
  const [image, setImage] = useState({ preview: "", data: "" });
  const [status, setStatus] = useState("");
  const [stlist, setStList] = useState([]);
  const [ctlist, setCtList] = useState([]);

  const handleCUserIdText = (evt) => {
    setCUserId(evt.target.value);
  };
  const handleCUserPassText = (evt) => {
    setCUserPass(evt.target.value);
  };
  const handleCustomerNameText = (evt) => {
    setCustomerName(evt.target.value);
  };
  const handleStIdSelect = (evt) => {
    setStId(evt.target.value);
    axios
      .get("http://localhost:9669/city/showcitybystate/" + evt.target.value)
      .then((res) => {
        setCtList(res.data);
      })
      .catch((err) => {
        alert(err);
      });
  };
  const handleCtIdSelect = (evt) => {
    setCtId(evt.target.value);
  };

  const handleCAddressText = (evt) => {
    setCAddress(evt.target.value);
  };
  const handleCContactText = (evt) => {
    setCContact(evt.target.value);
  };
  const handleCEmailText = (evt) => {
    setCEmail(evt.target.value);
  };
  const handleCidText = (evt) => {
    setCId(evt.target.value);
  };
  useEffect(() => {
    axios
      .get("http://localhost:9669/customer/getcustomercount/")
      .then((res) => {
        setCId(res.data.length + 1);
      })
      .catch((err) => {
        alert(err);
      });

    axios
      .get("http://localhost:9669/state/show/")
      .then((res) => {
        setStList(res.data);
      })
      .catch((err) => {
        alert(err);
      });
  }, []);

  const handleRegisterButton = async () => {
    var obj = {
      CUserId: cuserid,
      CUserPass: cuserpass,
      CustomerName: customername,
      StId: stid,
      CtId: ctid,
      CAddress: caddress,
      CContact: ccontact,
      CEmail: cemail,
      CPicName: cpicname,
      Cid: cid,
      Status: "Inactive",
    };

    let formData = new FormData();
    formData.append("file", image.data);
    const response = await fetch(
      "http://localhost:9669/customer/savecustomerimage",
      {
        method: "POST",
        body: formData,
      }
    );

    if (response) {
      if (response.statusText == "ok") {
        setStatus("File Uploaded Successfully");
      } else {
        setStatus("Failed to Upload File");
      }
    }
    axios
      .post("http://localhost:9669/customer/register", obj)
      .then((res) => {
        alert(res.data);
        console.log(res.data);
        if (res.data == "Registration Successfull") {
          axios
            .post("http://localhost:9669/email/sendemails/" + cemail)
            .then((res) => {
              alert(res.data);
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

  //browser and save image code
  const handleSubmit = async (evt) => {
    evt.preventDefault();
    let formData = new FormData();
    formData.append("file", image.data);
    const response = await fetch(
      "http://localhost:9669/customer/savecustomerimage",
      {
        method: "POST",
        body: formData,
      }
    );
    if (response) {
      if (response.statusText == "ok") {
        setStatus("File Uploaded Successfully");
      } else {
        setStatus("Failed to Upload File");
      }
    }
  };

  const handleFileChange = (evt) => {
    const img = {
      preview: URL.createObjectURL(evt.target.files[0]),
      data: evt.target.files[0],
    };
    setImage(img);
    setCPicName(evt.target.files[0].name);
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-yellow-50 px-4">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-2xl">
        <h2 className="text-2xl font-bold text-center text-blue-600 mb-6">
          Customer Registration
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Customer ID
            </label>
            <input
              type="text"
              value={cid}
              readOnly
              className="w-full px-4 py-2 border border-gray-300 rounded-md bg-gray-100"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              User ID
            </label>
            <input
              type="text"
              onChange={handleCUserIdText}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              onChange={handleCUserPassText}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Customer Name
            </label>
            <input
              type="text"
              onChange={handleCustomerNameText}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              State
            </label>
            <select
              onClick={handleStIdSelect}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
            >
              {stlist.map((item) => (
                <option key={item.StId} value={item.StId}>
                  {item.StName}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              City
            </label>
            <select
              onClick={handleCtIdSelect}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
            >
              {ctlist.map((item) => (
                <option key={item.ctid} value={item.ctid}>
                  {item.ctname}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Address
            </label>
            <input
              type="text"
              onChange={handleCAddressText}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Contact
            </label>
            <input
              type="number"
              onChange={handleCContactText}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              onChange={handleCEmailText}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Select Photo
            </label>
            <input type="file" onChange={handleFileChange} className="block" />
            {image.preview && (
              <img
                src={image.preview}
                alt="Preview"
                className="mt-2 w-24 h-24 rounded-md border object-cover"
              />
            )}
          </div>

          <div className="md:col-span-2">
            <button
              type="button"
              onClick={handleSubmit}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-md transition"
            >
              Upload Customer Photo
            </button>
          </div>

          <div className="md:col-span-2">
            <button
              type="button"
              onClick={handleRegisterButton}
              className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded-md transition"
            >
              Register
            </button>
          </div>

          {status && (
            <div className="md:col-span-2">
              <p className="text-green-600 font-medium mt-2 text-center">
                {status}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CustomerReg;
