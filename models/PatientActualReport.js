const mongoose = require("mongoose");

const PatientActualReportSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    doctor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    labReport: {
      type: String,
      trim: true,
    },

    scanReport: {
      type: String,
      trim: true,
    },

    aiReport: {
      type: String,
      trim: true,
    },

    prescription: {
      type: String,
      trim: true,
    },

    isPublished: {
      type: Boolean,
      default: true,
    },

    publishedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

PatientActualReportSchema.index({ doctor: 1, user: 1 });

module.exports = mongoose.model(
  "PatientActualReport",
  PatientActualReportSchema
);
