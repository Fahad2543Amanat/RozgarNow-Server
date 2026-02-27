const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema({
  employerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  category: { type: String, required: true },
  tasks: [
    {
      task: String,
      rate: Number,
      hours: Number,
    },
  ],
  city: { type: String, required: true },
  area: { type: String, required: true },
  description: { type: String },
  totalSalary: { type: Number, required: true },
  status: { type: String, enum: ["open", "closed"], default: "open" },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Job", jobSchema);
