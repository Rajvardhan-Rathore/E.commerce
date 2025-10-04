import React, { useState, useEffect } from "react";
import axios from "axios";

function Bill(props) {
  const [mydate, setMyDate] = useState();
  const [cname, setCName] = useState();
  const [caddress, setCAddress] = useState();
  const [ccontact, setCContact] = useState();
  const [sitems, setSItem] = useState([]);
  const [ispaymentdone, SetisPaymentDone] = useState(false);

  let total = 0;
  let nextbillid = "";

  useEffect(() => {
    setSItem(props.data.selitems || []);
    axios
      .get(
        "http://localhost:9669/customer/getcustomerdetails/" + props.data.cid
      )
      .then((res) => {
        setCName(res.data.CustomerName);
        setCAddress(res.data.CAddress);
        setCContact(res.data.CContact);
        setMyDate(formatDate(new Date()));
      })
      .catch((err) => {
        alert(err);
      });
  }, [props.data]);

  const formatDate = (date) => {
    const day = date.getDate();
    const month = date.getMonth() + 1;
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  function loadScript(src) {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = src;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  }

  function SaveBill() {
    axios
      .get("http://localhost:9669/bill/getbillid/")
      .then((res) => {
        nextbillid = parseInt(res.data[0].billid) + 1;
        const currentDate = formatDate(new Date());

        sitems.forEach((item) => {
          const billobj = {
            billid: nextbillid,
            billdate: currentDate,
            cid: props.data.cid,
            pid: item.pid,
          };
          axios
            .post("http://localhost:9669/bill/billsave", billobj)
            .then((res) => {
              console.log(res.data);
            });
        });
      })
      .catch((err) => alert("Error: " + err));
  }

  async function displayRazorpay() {
    if (ispaymentdone) {
      alert("Payment Already Done");
      return;
    }

    SaveBill();

    const res = await loadScript(
      "https://checkout.razorpay.com/v1/checkout.js"
    );
    if (!res) {
      alert("Razorpay SDK failed to load. Are you online?");
      return;
    }

    const totalAmount = sitems.reduce((sum, item) => sum + item.oprice, 0);
    const result = await axios.post(
      `http://localhost:9669/payment/orders/${totalAmount * 100}`
    );

    if (!result) {
      alert("Server error");
      return;
    }

    const { amount, id: order_id, currency } = result.data;

    const options = {
      key: "rzp_test_8CxHBNuMQt1Qn8",
      amount: amount.toString(),
      currency,
      name: "Universal Informatics Pvt. Ltd. Indore",
      description: "Test Transaction",
      order_id,
      handler: async function (response) {
        const data = {
          orderCreationId: order_id,
          razorpayPaymentId: response.razorpay_payment_id,
          razorpayOrderId: response.razorpay_order_id,
          razorpaySignature: response.razorpay_signature,
        };

        const result = await axios.post(
          "http://localhost:9669/payment/success",
          data
        );
        alert("Message from Payment Gateway: " + result.data);

        const paydetlobjdata = {
          ...data,
          cid: props.data.cid,
          billid: nextbillid,
          amount: amount / 100,
        };

        axios
          .post(
            "http://localhost:9669/paymentdetails/paymentdetailsave",
            paydetlobjdata
          )
          .then((res) => {
            alert(res.data);
            if (res.data === "payment details saved successfully") {
              SetisPaymentDone(true);
            }
          })
          .catch((err) => alert(err));
      },
      prefill: {
        name: "Universal Informatics",
        email: "universal@gmail.com",
        contact: "9999999999",
      },
      notes: {
        address: "Universal Informatics Indore Pvt. Ltd.",
      },
      theme: {
        color: "#61dafb",
      },
    };

    const paymentObject = new window.Razorpay(options);
    paymentObject.open();
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="bg-white shadow-md rounded-xl p-6 mb-6">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Customer Details
        </h2>
        <table className="table-auto w-full text-left text-gray-700">
          <tbody>
            <tr>
              <td className="font-semibold">Customer ID</td>
              <td>{props.data.cid}</td>
            </tr>
            <tr>
              <td className="font-semibold">Name</td>
              <td>{cname}</td>
            </tr>
            <tr>
              <td className="font-semibold">Address</td>
              <td>{caddress}</td>
            </tr>
            <tr>
              <td className="font-semibold">Contact</td>
              <td>{ccontact}</td>
            </tr>
            <tr>
              <td className="font-semibold">Bill Date</td>
              <td>{mydate}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="bg-white shadow-md rounded-xl p-6">
        <h2 className="text-xl font-semibold text-green-600 mb-4">
          Bill Details
        </h2>
        <table className="table-auto w-full mb-4 text-gray-700">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-2 text-left">ID</th>
              <th className="p-2 text-left">Product</th>
              <th className="p-2 text-left">Price</th>
              <th className="p-2 text-left">Photo</th>
            </tr>
          </thead>
          <tbody>
            {sitems.map((item, index) => (
              <tr key={index} className="border-t">
                <td className="p-2">{item.pid}</td>
                <td className="p-2">{item.pname}</td>
                <td className="p-2">{item.oprice}</td>
                <td className="p-2">
                  <img
                    src={`http://localhost:9669/product/getproductimage/${item.ppicname}`}
                    alt={item.pname}
                    className="h-12 w-12 object-cover rounded"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <h3 className="text-lg font-semibold text-right text-green-600">
          Total Amount = ₹{sitems.reduce((sum, item) => sum + item.oprice, 0)}
        </h3>
        <div className="mt-6 text-center">
          <button
            onClick={displayRazorpay}
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-xl transition"
          >
            Pay Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default Bill;
