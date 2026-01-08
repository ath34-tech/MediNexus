const express = require("express");
const passport = require("passport");
const PatientProfile = require("../models/PatientProfile");

const router = express.Router();

router.get(
  "/my-patients",
  passport.authenticate("jwt", { session: false }),
  async (req, res) => {
    try {
      const patients = await PatientProfile.find({
        doctor: req.user._id,
      }).populate("user", "email");

      res.json(patients);
    } catch (err) {
      res.status(500).json({ message: "Error fetching patients" });
    }
  }
);

module.exports = router;
