const express = require("express");
const passport = require("passport");
const AiImagingResult = require("../models/AiImagingResult");
const PatientProfile = require("../models/PatientProfile"); // ✅ ADD THIS

const router = express.Router();

router.post(
  "/imaging",
  passport.authenticate("jwt", { session: false }),
  async (req, res) => {
    try {
      //console.log("REQ BODY:", req.body);
      const profile = await PatientProfile.findById(req.body.patientProfileId);
      console.log(profile);

      if (!profile) {
        return res.status(400).json({
          message: "Invalid patientProfileId",
        });
      }

      const probabilitiesArray = Object.entries(
        req.body.classProbabilities
      ).map(([label, probability]) => ({
        label,
        probability,
      }));

      const result = await AiImagingResult.create({
        patientProfile: req.body.patientProfileId,
        imageUri: req.body.imageUri,
        diagnosis: req.body.diagnosis,
        confidence: req.body.confidence,
        classProbabilities: probabilitiesArray,
        aiDecisionStatus:
          req.body.confidence >= 0.7 ? "ACCEPTED" : "REJECTED_LOW_CONFIDENCE",
      });

      res.status(201).json(result);
    } catch (err) {
      console.error("AI SAVE ERROR:", err); 
      res.status(500).json({ message: "Error saving AI result" });
    }
  }
);

module.exports = router;
