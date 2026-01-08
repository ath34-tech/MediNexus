const express = require("express");
const passport = require("passport");
const PatientProfile = require("../models/PatientProfile");

const router = express.Router();

router.get(
  "/my-cases",
  passport.authenticate("jwt", { session: false }),
  async (req, res) => {
    try {

      const patient = await PatientProfile.findOne({
        user: req.user._id,
      }).populate("doctor", "name licenseNumber email");

      if (!patient) {
        return res.status(404).json({ message: "No cases found" });
      }

      res.json(patient);
    } catch (err) {
      res.status(500).json({ message: "Error fetching cases" });
    }
  }
);

module.exports = router;
