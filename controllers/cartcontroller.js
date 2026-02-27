const express = require("express");
const router = express.Router();
const { addToCart, getCart } = require("../controllers/cartcontroller");

router.post("/add", addToCart);
router.get("/", getCart);

module.exports = router;
