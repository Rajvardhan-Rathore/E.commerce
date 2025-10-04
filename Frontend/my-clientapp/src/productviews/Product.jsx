import React, { useEffect, useState } from "react";
import axios from "axios";

function Product(props) {
  const [pid, setPId] = useState();
  const [pname, setPName] = useState();
  const [pprice, setPPrice] = useState();
  const [oprice, setOPrice] = useState();
  const [ppicname, setPPicName] = useState();
  const [pcatgid, setPCatgId] = useState();
  const [pcatglist, setPCatgList] = useState([]);
  const [image, setImage] = useState({ preview: "", data: "" });
  const [status, setStatus] = useState("");
  const [plist, setPList] = useState([]);
  var cname = "";
  var catgname = "";

  var vendorid = props.data == undefined ? 0 : props.data;

  const handlePidText = (evt) => {
    setPId(evt.target.value);
  };
  const handlePNameText = (evt) => {
    setPName(evt.target.value);
  };
  const handlePPriceText = (evt) => {
    setPPrice(evt.target.value);
  };
  const handleOPriceText = (evt) => {
    setOPrice(evt.target.value);
  };
  const handlePCatgSelect = (evt) => {
    setPCatgId(evt.target.value);
  };
  useEffect(() => {
    // alert("VID="+vendorid)
    axios
      .get("http://localhost:9669/product/getmaxpid")
      .then((res) => {
        setPId(res.data.length + 1);
      })
      .catch((err) => {
        alert(err);
      });
    axios
      .get("http://localhost:9669/productcatg/show")
      .then((res) => {
        setPCatgList(res.data);
      })
      .catch((err) => {
        alert(err);
      });
  }, []);

  const handleSaveButton = () => {
    var obj = {
      pid: pid,
      pname: pname,
      pprice: pprice,
      oprice: oprice,
      ppicname: ppicname,
      pcatgid: pcatgid,
      vid: vendorid,
      status: "Active",
    };
    axios
      .post("http://localhost:9669/product/saveproduct/", obj)
      .then((res) => {
        alert("Product Saved");
      })
      .catch((err) => {
        alert(err);
      });
  };

  const handleShowButton = () => {
    axios
      .get("http://localhost:9669/product/showproductbyvendor/" + vendorid)
      .then((res) => {
        setPList(res.data);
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
      "http://localhost:9669/product/saveproductimage",
      {
        method: "POST",
        body: formData,
      }
    );
    if (response) {
      if (response.statusText == "ok") {
        setStatus("File Uploaded Successfully");
      } else {
        setStatus("Failed to upload file");
      }
    }
  };

  const handleFileChange = (evt) => {
    const img = {
      preview: URL.createObjectURL(evt.target.files[0]),
      data: evt.target.files[0],
    };
    setImage(img);
    setPPicName(evt.target.files[0].name);
  };
  const handleNewButton = () => {
    axios
      .get("http://localhost:9669/product/getmaxpid")
      .then((res) => {
        setPId(res.data.length + 1);
        setPName("");
        setPCatgId("");
        setPPrice("");
        setOPrice("");
        setPPicName("");
        setImage("");
      })
      .catch((err) => {
        alert(err);
      });
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="text-center">
        <p className="text-xl font-bold text-gray-700">Vendor Id: {vendorid}</p>
        <p className="bg-green-600 text-white py-2 px-4 mt-4 rounded-lg text-xl">
          Product Form
        </p>
      </div>

      {/* Product Form */}
      <div className="mt-6">
        <table className="w-full table-auto border-collapse">
          <tbody>
            <tr>
              <td className="font-semibold text-gray-700 py-2">Product Id</td>
              <td className="py-2">{pid}</td>
            </tr>
            <tr>
              <td className="font-semibold text-gray-700 py-2">Product Name</td>
              <td className="py-2">
                <input
                  type="text"
                  className="border-2 border-gray-300 rounded-lg p-2"
                  onChange={handlePNameText}
                  value={pname}
                />
              </td>
            </tr>
            <tr>
              <td className="font-semibold text-gray-700 py-2">Price</td>
              <td className="py-2">
                <input
                  type="number"
                  className="border-2 border-gray-300 rounded-lg p-2"
                  onChange={handlePPriceText}
                  value={pprice}
                />
              </td>
            </tr>
            <tr>
              <td className="font-semibold text-gray-700 py-2">Offer Price</td>
              <td className="py-2">
                <input
                  type="number"
                  className="border-2 border-gray-300 rounded-lg p-2"
                  onChange={handleOPriceText}
                  value={oprice}
                />
              </td>
            </tr>
            <tr>
              <td className="font-semibold text-gray-700 py-2">Select Photo</td>
              <td className="py-2">
                <input
                  type="file"
                  className="border-2 border-gray-300 rounded-lg p-2"
                  onChange={handleFileChange}
                  name="file"
                />
                {image.preview && (
                  <img
                    src={image.preview}
                    alt="Preview"
                    className="mt-2"
                    width="100"
                    height="100"
                  />
                )}
              </td>
            </tr>
            <tr>
              <td className="py-2">Category</td>
              <td className="py-2">
                <select
                  className="border-2 border-gray-300 rounded-lg p-2"
                  onChange={handlePCatgSelect}
                >
                  {pcatglist.map((item) => (
                    <option key={item.pcatgid} value={item.pcatgid}>
                      {item.pcatgname}
                    </option>
                  ))}
                </select>
              </td>
            </tr>
            <tr>
              <td className="py-4">
                <button
                  type="button"
                  className="bg-blue-500 text-white py-2 px-4 rounded-lg"
                  onClick={handleNewButton}
                >
                  New
                </button>
              </td>
              <td className="py-4">
                <button
                  type="button"
                  className="bg-green-500 text-white py-2 px-4 rounded-lg"
                  onClick={handleSaveButton}
                >
                  Save
                </button>
              </td>
              <td className="py-4">
                <button
                  type="button"
                  className="bg-yellow-500 text-white py-2 px-4 rounded-lg"
                  onClick={handleShowButton}
                >
                  Show
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Product List */}
      <div className="mt-8">
        <p className="bg-green-600 text-white py-2 px-4 rounded-lg text-xl">
          Product List
        </p>
        <table className="w-full mt-4 table-auto border-collapse">
          <thead>
            <tr>
              <th className="py-2 px-4 font-semibold text-gray-700">SNO</th>
              <th className="py-2 px-4 font-semibold text-gray-700">
                Product Id
              </th>
              <th className="py-2 px-4 font-semibold text-gray-700">
                Product Name
              </th>
              <th className="py-2 px-4 font-semibold text-gray-700">Price</th>
              <th className="py-2 px-4 font-semibold text-gray-700">
                Offer Price
              </th>
              <th className="py-2 px-4 font-semibold text-gray-700">
                Category Name
              </th>
              <th className="py-2 px-4 font-semibold text-gray-700">Photo</th>
            </tr>
          </thead>
          <tbody>
            {plist.map((item, index) => (
              <tr key={item.pid} className="border-t">
                <td className="py-2 px-4">{index + 1}</td>
                <td className="py-2 px-4">{item.pid}</td>
                <td className="py-2 px-4">{item.pname}</td>
                <td className="py-2 px-4">{item.pprice}</td>
                <td className="py-2 px-4">{item.oprice}</td>
                <td className="py-2 px-4">
                  {pcatglist.map((citem) => {
                    if (item.pcatgid === citem.pcatgid) {
                      return citem.pcatgname;
                    }
                  })}
                </td>
                <td className="py-2 px-4">
                  <img
                    src={`http://localhost:9669/product/getproductimage/${item.ppicname}`}
                    alt={item.pname}
                    width="100"
                    height="100"
                    className="rounded-lg"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Product;
