const port = 9669;
const express = require("express");
const app = express();
const cors = require("cors");
const bodyparser = require("body-parser");
const productCatgRoute = require("./admin/productcatg.route");
const config = require("./DB");
const mongoose = require("mongoose");
const stateRoute = require("./admin/state.route");
const cityRoute = require("./admin/city.route");
const vendorRoute = require("./vendor/vendor.route");
const productRoute = require("./product/product.route");
const customerRoute = require("./customer/customer.route");
const billRoute = require("./admin/bills/bill.route");
const paymentdetailsRoute = require("./admin/bills/paymentdetails.route");
const paymentRoute = require("./payment");
const emailrouter = require("./emailmgt");
const emailactivationrouter = require("./emailactivation");

app.use(cors());
app.use(bodyparser.json());
app.use(bodyparser.urlencoded({ extended: true }));

app.use("/productcatg", productCatgRoute);
app.use("/state", stateRoute);
app.use("/city", cityRoute);
app.use("/vendor", vendorRoute);
app.use("/product", productRoute);
app.use("/customer", customerRoute);
app.use("/bill", billRoute);
app.use("/paymentdetails", paymentdetailsRoute);
app.use("/email", emailrouter);
app.use("/payment", paymentRoute);
app.use("/emailactivation", emailactivationrouter);

mongoose
  .connect(config.URL)
  .then((res) => {
    console.log("Database connected");
  })
  .catch((err) => {
    console.log(err);
  });

app.listen(port, () => {
  console.log("Server is running on port : ", port);
});
