const express = require("express");
const { model } = require("mongoose");
const {
  registerUser,
  loginUser,
  logoutUser,
  foodPartnerRegister,
  foodPartnerLogin,
  foodPartnerLogout,
} = require("../controller/auth.controller");

const router = express.Router();

//user auth apis
router.post("/user/register", registerUser);
router.post("/user/login", loginUser);
router.post("/user/logout", logoutUser);

//foodPartner auth apis
router.post("/food-partner/register", foodPartnerRegister);
router.post("/food-partner/login", foodPartnerLogin);
router.post("/food-partner/logout", foodPartnerLogout);

module.exports = router;
