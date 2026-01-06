const mongoose = require("mongoose");

const AiImagingResultSchema = new mongoose.Schema({
  patientProfile: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "PatientProfile",
    required: true,
  },

  imageUri: {
    type: String,
    required: true,
  },

  diagnosis: {
    type: String,
    required: true,
  },

  confidence: {
    type: Number,
    required: true,
  },

  classProbabilities: [
    {
      label: String,
      probability: Number,
    },
  ],

  aiDecisionStatus: {
    type: String,
    enum: ["ACCEPTED", "REJECTED_LOW_CONFIDENCE"],
    default: "REJECTED_LOW_CONFIDENCE",
  },

  modelName: {
    type: String,
    default: "Imaging-CNN-v1",
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("AiImagingResult", AiImagingResultSchema);
