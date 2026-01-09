require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const passport = require("passport");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

app.use(passport.initialize());
require("./config/passport")(passport);
app.use("/api/doctor", require("./routes/doctorAuth"));
app.use("/api/user", require("./routes/userAuth"));
app.use("/api/patient-profile", require("./routes/patientProfile"));
app.use("/api/doctor", require("./routes/doctorPatients"));
app.use("/api/", require("./routes/patientgetreports"));

app.use("/api/patient", require("./routes/patientActualReport"));

app.use("/api/user", require("./routes/userCases"));
app.use("/api/ai", require("./routes/aiImaging"));
app.use("/api/doctor", require("./routes/doctorReports"));

app.get("/", (req, res) => {
  res.send("MediNexus Backend Running");
});

app.get(
  "/api/protected",
  passport.authenticate("jwt", { session: false }),
  (req, res) => {
    res.json({
      message: "Access granted",
      loggedInAs: req.user.role || "doctor/user",
      user: req.user,
    });
  }
);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} yuhu`);
});
