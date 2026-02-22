const express = require("express");
const Procurement = require("../models/Procurement");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

const router = express.Router();

router.post("/", auth, role("Manager"), async (req, res) => {
  const record = await Procurement.create(req.body);
  res.json(record);
});

module.exports = router;