const express=require("express");
const {createFullInvoice, getProducts} = require("../Controller/InvoiceController.js");

const router=express.Router();



// router.post("/",createCustomer);
// router.post("/", createProduct);
router.post("/",createFullInvoice);
router.get("/",getProducts);

module.exports=router
