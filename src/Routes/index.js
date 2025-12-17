const express = require("express");
const userRoutes = require("./userRoutes.js");
const invoicecustomerRoutes = require("./invoiceRoutes.js");

const router = express.Router();
router.use("/api/user", userRoutes);
router.use("/api/getuser", userRoutes);
router.use("/api/update-user", userRoutes);
router.use("/api/delete-user", userRoutes);



//invoice details routes
// router.use("/api/create-customer", invoicecustomerRoutes);
// router.use("/api/create-product", invoicecustomerRoutes);
router.use("/api/create-invoice", invoicecustomerRoutes);
router.use("/api/view-product", invoicecustomerRoutes);



module.exports = router;
