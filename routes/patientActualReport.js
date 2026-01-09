const express = require("express");
const passport = require("passport");
const PatientActualReport = require("../models/PatientActualReport");

const router = express.Router();

router.post(
  "/:userId/actual-report",
  passport.authenticate("jwt", { session: false }),
  async (req, res) => {
    try {
      const { userId } = req.params;
      const { labReport, scanReport, aiReport, prescription } = req.body;

      if (!labReport && !scanReport && !aiReport && !prescription) {
        return res.status(400).json({
          message: "At least one report field is required",
        });
      }

      const report = await PatientActualReport.create({
        user: userId,
        doctor: req.user._id, 
        labReport,
        scanReport,
        aiReport,
        prescription,
      });

      res.status(201).json({
        message: "Patient report created successfully",
        report,
      });
    } catch (err) {
      console.error("PATIENT ACTUAL REPORT ERROR:", err);
      res.status(500).json({
        message: "Error creating patient report",
      });
    }
  }
);

module.exports = router;
