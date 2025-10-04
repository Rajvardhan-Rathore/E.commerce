import React, { useEffect, useState } from "react";
import axios from "axios";
import CustomerHome from "./CustomerHome";
import ReactDOM from "react-dom/client";
import Cookies from "js-cookie";

function CustomerLogin() {
  const [uid, setUId] = useState("");
  const [upass, setUPass] = useState("");
  const [ischecked, setIsChecked] = useState(false);

  const handleUIdText = (evt) => setUId(evt.target.value);
  const handleUPassText = (evt) => setUPass(evt.target.value);

  useEffect(() => {
    const mycookies = Cookies.get("auth");
    if (mycookies !== undefined) {
      const obj = JSON.parse(mycookies);
      setUId(obj.username);
      setUPass(obj.password);
    }
  }, []);

  const handleLoginButton = () => {
    const obj = {
      CUserId: uid,
      CUserPass: upass,
    };

    axios.post("http://localhost:9669/customer/login", obj).then((res) => {
      if (res.data.CUserId !== undefined) {
        if (res.data.Status === "Inactive") {
          alert("User Not Active. Please Wait for Activation.");
          return;
        }

        if (ischecked) {
          const userData = {
            username: uid,
            password: upass,
          };
          const expirationTime = new Date(new Date().getTime() + 6000000);
          Cookies.set("auth", JSON.stringify(userData), {
            expires: expirationTime,
          });
        }

        const userSessionData = {
          userfullname: res.data.CustomerName,
        };
        const sessionData = {
          data: userSessionData,
          expiry: new Date().getTime() + 60000,
        };
        sessionStorage.setItem("sessionauth", JSON.stringify(sessionData));

        const root = ReactDOM.createRoot(document.getElementById("root"));
        const customerObj = {
          cfname: res.data.CustomerName,
          cpicname: res.data.CPicName,
          cid: res.data.Cid,
        };
        root.render(<CustomerHome data={customerObj} />);
      } else {
        alert("Invalid ID/Password");
      }
    });
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-md rounded-xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-semibold text-center text-yellow-600 mb-6">
          Customer Login Form
        </h2>
        <div className="space-y-4">
          <div>
            <label className="block mb-1 text-gray-700 font-medium">
              User ID
            </label>
            <input
              type="text"
              value={uid}
              onChange={handleUIdText}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
          </div>
          <div>
            <label className="block mb-1 text-gray-700 font-medium">
              Password
            </label>
            <input
              type="password"
              value={upass}
              onChange={handleUPassText}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
          </div>
          <div className="flex items-center">
            <input
              type="checkbox"
              checked={ischecked}
              onChange={(e) => setIsChecked(e.target.checked)}
              className="mr-2"
            />
            <label className="text-gray-600">Remember Me</label>
          </div>
          <button
            onClick={handleLoginButton}
            className="w-full bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded-lg transition-all"
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
}

export default CustomerLogin;
