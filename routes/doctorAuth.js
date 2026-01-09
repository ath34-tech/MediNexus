const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Doctor = require("../models/Doctor");

const router = express.Router();

router.post("/signup", async (req, res) => {
  try {
    const { email, password, name, licenseNumber } = req.body;

    const existingDoctor = await Doctor.findOne({ email });
    if (existingDoctor) {
      return res.status(400).json({ message: "Doctor already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const doctor = await Doctor.create({
      email,
      password: hashedPassword,
      name,
      licenseNumber,
    });

    const token = jwt.sign(
      {
        id: doctor._id,
        type: "doctor",
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );
    res.status(201).json({
      message: "Doctor registered successfully",
      token,
      doctor: {
        id: doctor._id,
        email: doctor.email,
      },
    });
  } catch (err) {
    console.error("Doctor signup error:", err);

    res.status(500).json({ message: "Server error" });
  }
});
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const doctor = await Doctor.findOne({ email });
    if (!doctor) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, doctor.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      {
        id: doctor._id,
        type: "doctor",
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      message: "Doctor login successful",
      token,
      doctor: {
        id: doctor._id,
        email: doctor.email,
        licenseNumber: doctor.licenseNumber,
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});
module.exports = router;
