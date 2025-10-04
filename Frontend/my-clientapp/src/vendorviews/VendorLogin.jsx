import React, { useState, useEffect } from "react";
import axios from "axios";
import VendorHome from "./VendorHome";
import ReactDOM from "react-dom/client";
import Cookies from "js-cookie";
import VendorReg from "./VendorReg";

const VendorLogin = () => {
  const [uid, setUId] = useState();
  const [upass, setUPass] = useState();
  const [ischecked, setIsChecked] = useState();

  const handleUIdText = (evt) => {
    setUId(evt.target.value);
  };

  const handleUPassText = (evt) => {
    setUPass(evt.target.value);
  };

  useEffect(() => {
    var myccokies = Cookies.get("vauth");
    if (myccokies != undefined) {
      var obj = JSON.parse(myccokies);
      setUId(obj.username);
      setUPass(obj.password);
    }
  }, []);

  const handleLoginButton = () => {
    var obj = {
      vuid: uid,
      vupass: upass,
    };
    axios.post("http://localhost:9669/vendor/login", obj).then((res) => {
      if (res.data.VUserId !== undefined) {
        if (res.data.Status === "Inactive") {
          alert("User Not Active Please Wait For Admin Activation Process");
          return;
        }

        if (ischecked === true) {
          const userData = {
            username: uid,
            password: upass,
          };
          const expirationtime = new Date(new Date().getTime() + 6000000);
          Cookies.set("vauth", JSON.stringify(userData), {
            expires: expirationtime,
          });
        }

        const userSessionData = {
          vuserfullname: res.data.VendorName,
        };
        const sessionexpirationTime = () => {
          new Date(new Date().getTime() + 6000000);
          sessionStorage.setItem(
            "vsessionauth",
            JSON.stringify(userSessionData),
            sessionexpirationTime
          );

          const root = ReactDOM.createRoot(document.getElementById("root"));
          var obj = {
            vfname: res.data.VendorName,
            vpicname: res.data.VPicName,
            vid: res.data.Vid,
          };
          alert("Vendor Id" + obj.vid);
          root.render(<VendorHome data={obj}></VendorHome>);
        };
        sessionexpirationTime();
      } else {
        alert("Invalid ID/Password");
      }
    });
  };

  const handleIsRemember = () => {
    setIsChecked(true);
  };

  const handleRegister = () => {
    const root = ReactDOM.createRoot(document.getElementById("root"));
    root.render(<VendorReg />);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-yellow-50">
      <div className="bg-white shadow-2xl rounded-2xl p-10 w-full max-w-md">
        <center>
          <h2 className="text-2xl font-bold text-yellow-600 mb-6">
            Vendor Login
          </h2>
        </center>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              User Id
            </label>
            <input
              type="text"
              onChange={handleUIdText}
              value={uid}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              onChange={handleUPassText}
              value={upass}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>

          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              onClick={handleIsRemember}
              checked={ischecked}
              onChange={() => setIsChecked(!ischecked)}
              className="accent-yellow-500"
            />
            <span className="text-gray-700 text-sm">Remember Me</span>
          </div>

          <div className="flex space-x-4 pt-4">
            <button
              type="submit"
              onClick={handleLoginButton}
              className="w-full bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded-md font-semibold transition"
            >
              Login
            </button>

            <button
              type="submit"
              onClick={handleRegister}
              className="w-full bg-gray-200 hover:bg-gray-300 text-gray-700 py-2 rounded-md font-semibold transition"
            >
              Register
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendorLogin;
