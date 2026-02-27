const express = require("express");
const router = express.Router();

const { getCart, addCart } = require("../controllers/cartcontroller");

router.get("/", getCart);
router.post("/", addCart);

module.exports = router;
