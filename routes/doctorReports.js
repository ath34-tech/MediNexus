const express = require("express");
const passport = require("passport");
const PatientProfile = require("../models/PatientProfile");

const router = express.Router();

router.post(
  "/patient/:patientId/report",
  passport.authenticate("jwt", { session: false }),
  async (req, res) => {
    try {
      const { patientId } = req.params;
      const { labReport, scanReport, aiReport, prescription } = req.body;

      // At least one field required
      if (!labReport && !scanReport && !aiReport && !prescription) {
        return res.status(400).json({
          message: "At least one report field is required",
        });
      }

      const patient = await PatientProfile.findById(patientId);

      if (!patient) {
        return res.status(404).json({ message: "Patient not found" });
      }

      // doctor ownership check
      if (patient.doctor.toString() !== req.user._id.toString()) {
        return res.status(403).json({ message: "Access denied" });
      }

      patient.reports.push({
        labReport,
        scanReport,
        aiReport,
        prescription,
      });

      await patient.save();

      res.status(200).json({
        message: "Report added successfully",
        report: patient.reports.at(-1), // latest report
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Error adding report" });
    }
  }
);


module.exports = router;
