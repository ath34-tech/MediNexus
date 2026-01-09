const express = require("express");
const passport = require("passport");
const PatientActualReport = require("../models/PatientActualReport");

const router = express.Router();

router.get(
  "/my-actual-reports",
  passport.authenticate("jwt", { session: false }),
  async (req, res) => {
    try {
      const patientId = req.user._id; 
      const reports = await PatientActualReport.find({
        user: patientId,
        isPublished: true, 
      })
        .populate("doctor", "email name") 
        .sort({ createdAt: -1 });

      res.status(200).json({
        message: "Patient reports fetched successfully",
        reports,
      });
    } catch (err) {
      console.error("PATIENT GET REPORT ERROR:", err);
      res.status(500).json({
        message: "Error fetching patient reports",
      });
    }
  }
);

module.exports = router;
