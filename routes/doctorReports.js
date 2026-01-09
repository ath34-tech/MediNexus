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
      const { reportUri } = req.body;

      if (!reportUri) {
        return res.status(400).json({ message: "reportUri is required" });
      }

      const patient = await PatientProfile.findById(patientId);

      if (!patient) {
        return res.status(404).json({ message: "Patient not found" });
      }

      if (patient.doctor.toString() !== req.user._id.toString()) {
        return res.status(403).json({ message: "Access denied" });
      }

      patient.reports.push(reportUri);
      await patient.save();

      res.status(200).json({
        message: "Report uploaded successfully",
        reports: patient.reports,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Error uploading report" });
    }
  }
);

module.exports = router;
