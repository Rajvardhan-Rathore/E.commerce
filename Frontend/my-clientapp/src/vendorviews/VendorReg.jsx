import axios from "axios";
import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import VendorLogin from "./VendorLogin";

const VendorReg = () => {
  const [vuserid, setVUserId] = useState();
  const [vuserpass, setVUserPass] = useState();
  const [vendorname, setVendorName] = useState();
  const [vaddress, setVAddress] = useState();
  const [vcontact, setVContact] = useState();
  const [vemail, setVEmail] = useState();
  const [vpicname, setVPicName] = useState();
  const [vid, setVId] = useState();
  const [image, setImage] = useState({ preview: "", data: "" });
  const [status, setStatus] = useState("");

  const handleVUserIdText = (evt) => {
    setVUserId(evt.target.value);
  };
  const handleVUserPassText = (evt) => {
    setVUserPass(evt.target.value);
  };
  const handleVendorNameText = (evt) => {
    setVendorName(evt.target.value);
  };
  const handleVAddressText = (evt) => {
    setVAddress(evt.target.value);
  };
  const handleVContactText = (evt) => {
    setVContact(evt.target.value);
  };
  const handleVEmailText = (evt) => {
    setVEmail(evt.target.value);
  };
  const handleVidText = (evt) => {
    setVid(evt.target.value);
  };
  useEffect(() => {
    axios
      .get("http://localhost:9669/vendor/getvendorcount/")
      .then((res) => {
        setVId(res.data.length + 1);
      })
      .catch((err) => {
        alert(err);
      });
  }, []);
  const handleRegisterButton = () => {
    var obj = {
      VUserId: vuserid,
      VUserPass: vuserpass,
      VendorName: vendorname,
      VAddress: vaddress,
      VContact: vcontact,
      VEmail: vemail,
      VPicName: vpicname,
      Vid: vid,
      Status: "Inactive",
    };
    axios
      .post("http://localhost:9669/vendor/register/", obj)
      .then((res) => {
        alert(res.data);
      })
      .catch((err) => {
        alert(err);
      });
  };
  //browse and save image code
  const handleSubmit = async (evt) => {
    evt.preventDefault();
    let formData = new FormData();
    formData.append("file", image.data);
    const response = await fetch(
      "http://localhost:9669/vendor/savevendorimage",
      {
        method: "POST",
        body: formData,
      }
    );
    if (response) {
      if (response.statusText == "ok") {
        setStatus("File Uploaded SuccessFully");
      } else {
        setStatus("Failed to Upload file");
      }
    }
  };
  const handleFileChange = (evt) => {
    const img = {
      preview: URL.createObjectURL(evt.target.files[0]),
      data: evt.target.files[0],
    };
    setImage(img);
    setVPicName(evt.target.value[0].name);
  };
  const handleLoginButton = () => {
    const root = ReactDOM.createRoot(document.getElementById("root"));
    root.render(<VendorLogin />);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-yellow-50 px-4">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-2xl">
        <h2 className="text-2xl font-bold text-center text-blue-600 mb-6">
          Vendor Registration
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Vendor Id
            </label>
            <div className="text-gray-800 font-semibold">{vid}</div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              User Id
            </label>
            <input
              type="text"
              onChange={handleVUserIdText}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              onChange={handleVUserPassText}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Vendor Name
            </label>
            <input
              type="text"
              onChange={handleVendorNameText}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Address
            </label>
            <input
              type="text"
              onChange={handleVAddressText}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Contact
            </label>
            <input
              type="number"
              maxLength={10}
              minLength={10}
              onChange={handleVContactText}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="text"
              onChange={handleVEmailText}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Select Photo
            </label>
            <input
              type="file"
              onChange={handleFileChange}
              name="file"
              className="block"
            />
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
              type="submit"
              onClick={handleSubmit}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-md transition"
            >
              Upload Vendor Photo
            </button>
          </div>

          <div className="md:col-span-2 flex gap-4 pt-2">
            <button
              type="submit"
              onClick={handleRegisterButton}
              className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded-md transition"
            >
              Register
            </button>

            <button
              type="submit"
              onClick={handleLoginButton}
              className="w-full bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-2 rounded-md transition"
            >
              Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendorReg;
