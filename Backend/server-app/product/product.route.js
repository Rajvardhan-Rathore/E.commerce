const express = require("express");
const productRoute = express.Router();
let Product = require("./product.model");
const multer = require("multer");

productRoute.route("/saveproduct").post((req, res) => {
  let product = new Product(req.body);
  console.log(product);
  product
    .save()
    .then((product) => {
      res.send("product added successfully");
      res.end();
    })
    .catch((err) => {
      res.send(err);
    });
});

productRoute.route("/showproduct").get(function (req, res) {
  Product.find()
    .then((product) => {
      console.log(product);
      res.send(product);
      res.end();
    })
    .catch((err) => {
      res.status(400).send("Data Not found Something went wrong");
      res.end();
    });
});
productRoute.route("/showproductstatus/:pid").get(function (req, res) {
  Product.findOne({ pid: req.params.pid })
    .then((product) => {
      console.log(product);
      res.send(product);
      res.end();
    })
    .catch((err) => {
      res.status(400).send("Data Not found Something went wrong");
      res.end();
    });
});
//get product count for Id
productRoute.route("/getmaxpid").get(function (req, res) {
  Product.find()
    .then((product) => {
      console.log(product);
      res.send(product);
      res.end();
    })
    .catch((err) => {
      res.status(400).send("Data Not found Something went wrong");
      res.end();
    });
});
//save product image
const stv = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(
      null,
      "C:/Users/LENOVO PC/Desktop/MernStack/Project/Backend/server-app/product/productimages"
    );
  },
  filename: (req, file, cb) => {
    cb(null, file.originalname);
  },
});
const uploadv = multer({ storage: stv });
productRoute.post("/saveproductimage", uploadv.single("file"), (req, res) => {
  res.send("Upload Success");
  res.end();
});
//get product image
productRoute.route("/getproductimage/:picname").get((req, res) => {
  res.sendFile(
    "C:/Users/LENOVO PC/Desktop/MernStack/Project/Backend/server-app/product/productimages/" +
      req.params.picname
  );
});

//get product by vendor
productRoute.route("/showproductbyvendor/:vid").get(function (req, res) {
  Product.find({ vid: req.params.vid })
    .then((product) => {
      console.log(product);
      res.send(product);
      res.end();
    })
    .catch((err) => {
      res.status(400).send("Data Not found Something went wrong");
      res.end();
    });
});
//get product by Category
productRoute.route("/showproductbycatgid/:pcatgid").get(function (req, res) {
  Product.find({ pcatgid: req.params.pcatgid })
    .then((product) => {
      console.log(product);
      res.send(product);
      res.end();
    })
    .catch((err) => {
      res.send(err);
      res.end();
    });
});
//update Status
productRoute.route("/updateproductstatus/:pid/:status").put((req, res) => {
  Product.updateOne({ pid: req.params.pid }, { status: req.params.status })
    .then((state) => {
      res.send("Data updated");
      res.end();
    })
    .catch((err) => {
      res.send(err);
      res.end();
    });
});
module.exports = productRoute;
