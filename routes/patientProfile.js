const express = require("express");
const passport = require("passport");
const PatientProfile = require("../models/PatientProfile");

const router = express.Router();


router.post(
  "/",
  passport.authenticate("jwt", { session: false }),
  async (req, res) => {
    try {
      const profile = await PatientProfile.create({
        user: req.user._id,
        ...req.body,
      });

      res.status(201).json(profile);
    } catch (err) {
      res.status(500).json({ message: "Error creating patient profile" });
    }
  }
);

module.exports = router;
