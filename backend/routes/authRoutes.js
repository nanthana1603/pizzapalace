const express = require("express");
const router = express.Router();
const User = require("../models/User");

let otpStore = {};

router.post("/send-otp", async (req, res) => {
  const { phone } = req.body;

  const otp = Math.floor(1000 + Math.random() * 9000);

  otpStore[phone] = otp;

  console.log(`OTP for ${phone}: ${otp}`);

  res.json({
    success: true,
    message: "OTP Sent Successfully"
  });
});

router.post("/verify-otp", async (req, res) => {
  const { phone, otp } = req.body;

  if (otpStore[phone] == otp) {
    res.json({
      success: true,
      message: "OTP Verified"
    });
  } else {
    res.json({
      success: false,
      message: "Invalid OTP"
    });
  }
});

router.post("/profile", async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();

    res.json({
      success: true,
      message: "Profile Saved"
    });
  } catch (error) {
    res.json({
      success: false,
      message: "Error Saving Profile"
    });
  }
});

module.exports = router;