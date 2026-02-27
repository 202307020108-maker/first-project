const express = require("express");
const router = express.Router();

const { getProducts, addProduct } = require("../controllers/productcontroller");
const { validateProduct } = require("../middleware/validate");

// GET all products
router.get("/", getProducts);

// POST add product
router.post("/", validateProduct, addProduct);

module.exports = router;
