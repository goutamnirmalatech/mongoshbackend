const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    content: { type: String },
    status: {
      type: String,
      enum: ["pending", "in-progress", "completed"],
      default: "pending",
    },
    priority: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "medium",
    },
    dueDate: { type: Date },
    completedAt: { type: Date, default: null },
    createdBy: { type: String, default: "Nirmala" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("task", todoSchema);
