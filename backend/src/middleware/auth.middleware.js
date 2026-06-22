const { model } = require("mongoose");
const foodPartnerModel = require("../model/foodpartner.model");
const userModel = require("../model/user.model");
const jwt = require("jsonwebtoken");

async function foodPartnerAuth(req, res, next) {
  const token = req.cookies?.token || req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "please login first" });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const foodPartner = await foodPartnerModel.findById(decoded.id);

    if (!foodPartner) {
      return res.status(401).json({ message: "Food partner not found" });
    }

    req.foodPartner = foodPartner;
    next();
  } catch (error) {
    console.error("foodPartnerAuth error:", error);
    return res.status(401).json({ message: "Invalid token" });
  }
}
async function authUserMiddleware(req, res, next) {
  const token =
    req.cookies?.token ||
    (req.headers.authorization && req.headers.authorization.split(" ")[1]);

  if (!token) {
    return res.status(401).json({
      message: "please login first",
    });
  }
  try {
    const decode = jwt.verify(token, process.env.JWT_SECRET);

    const user = await userModel.findById(decode.id);

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error("authUserMiddleware error:", error);
    return res.status(401).json({ message: "Invalid token" });
  }
}

module.exports = {
  foodPartnerAuth,
  authUserMiddleware,
};
