const mongoose = require("mongoose");

const salesSchema = new mongoose.Schema({
  saleType: {
    type: String,
    enum: ["cash", "credit"],
    required: true
  },

  produceName: String,
  produceType: String,
  tonnage: Number,

  amountPaid: Number,
  buyerName: String,
  salesAgentName: String,

  nationalId: String,
  location: String,
  contacts: String,
  amountDue: Number,
  dueDate: Date,
  dispatchDate: Date,

  date: Date,
  time: String
});

module.exports = mongoose.model("Sales", salesSchema);