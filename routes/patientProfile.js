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
        user: req.body.user, 
        doctor: req.user._id,
        name: req.body.name,
        age: req.body.age,
        gender: req.body.gender,
        idProofUri: req.body.idProofUri,
        prescriptionUri: req.body.prescriptionUri,
      });

      res.status(201).json(profile);
    } catch (err) {
      console.log(err);
      res.status(500).json({ message: "Error creating patient profile" });
    }
  }
);
module.exports = router;
