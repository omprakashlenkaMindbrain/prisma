const express = require("express");
const { CreateUser, getUser, updateUser, deleteUser } = require("../Controller/UserController.js");

const router = express.Router();

//user routes
router.post("/", CreateUser);
router.get("/",getUser);
router.put("/", updateUser);
router.delete("/:id", deleteUser);


module.exports = router;
