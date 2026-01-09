const mongoose = require("mongoose");

const PatientProfileSchema = new mongoose.Schema(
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

    name: {
      type: String,
      required: true,
      trim: true,
    },

    age: {
      type: Number,
      required: true,
    },

    gender: {
      type: String,
      enum: ["male", "female", "other"],
      required: true,
    },

    idProofUri: {
      type: String,
      required: true,
    },

    prescriptionUri: {
      type: String,
      required: true,
    },

    reports: [
      {
        type: String,
        required: true,
      },
    ],
    
    
  },
  { timestamps: true }
);
PatientProfileSchema.index({ doctor: 1, user: 1 }, { unique: true });

module.exports = mongoose.model("PatientProfile", PatientProfileSchema);
