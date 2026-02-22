const express = require("express");
const Sales = require("../models/Sales");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

/* CASH SALE */
router.post("/cash", auth, async (req, res) => {
  const sale = await Sales.create({
    ...req.body,
    saleType: "cash"
  });

  res.json(sale);
});

/* CREDIT SALE */
router.post("/credit", auth, async (req, res) => {
  const sale = await Sales.create({
    ...req.body,
    saleType: "credit"
  });

  res.json(sale);
});

module.exports = router;