const userModel = require("../model/user.model");
const foodPartnerModel = require("../model/foodpartner.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

async function registerUser(req, res) {
  const { fullName, email, password } = req.body;
  if (!fullName || !email || !password) {
    res.status(401).json({ message: "All fileds are required" });
  }
  const isUserAlreadyExists = await userModel.findOne({ email });
  if (isUserAlreadyExists) {
    return res.status(400).json({
      message: "user already exists",
    });
  }
  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await userModel.create({
    fullName,
    email,
    password: hashedPassword,
  });

  const token = jwt.sign(
    {
      id: user._id,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "1d",
    },
  );
    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "none",
      secure: process.env.NODE_ENV === "production",
      maxAge: 24 * 60 * 60 * 1000,
      path: "/",
    });
  res.status(201).json({
    message: " User register successfully ",
    user: {
      _id: user._id,
      email: user.email,
      fullName: user.fullName,
    },
  });
}

async function loginUser(req, res) {
  const { email, password } = req.body;
  const user = await userModel.findOne({ email });
  if (!user) {
    return res.status(401).json({ message: "user not existe" });
  }
  const checkPassword = await bcrypt.compare(password, user.password);
  if (!checkPassword) {
    return res.status(401).json({ message: "password is incorrect" });
  }
  const token = jwt.sign(
    {
      id: user._id,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    },
  );
    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "none",
      secure: process.env.NODE_ENV === "production",
      maxAge: 24 * 60 * 60 * 1000,
    });
  res.status(200).json({
    message: "user logged in successfully",
    token: token,
    user: {
      id: user._id,
      email: user.email,
    },
  });
}

async function logoutUser(req, res) {
  res.clearCookie("token");
  res.status(200).json({
    message: "User logout successfully",
  });
}

async function foodPartnerRegister(req, res) {
  const { name, email, password, restaurantName, phone } = req.body;
  if (!name || !email || !password || !restaurantName || !phone) {
    res.status(401).json({ message: "All fileds are required" });
  }

  const isAccountAlreadyExists = await foodPartnerModel.findOne({ email });
  if (isAccountAlreadyExists) {
    res.status(401).json({ message: "user already exists.." });
  }
  const hashPassword = await bcrypt.hash(password, 10);

  const foodPartner = await foodPartnerModel.create({
    name,
    email,
    password: hashPassword,
    restaurantName,
    phone,
  });
  const token = jwt.sign(
    {
      id: foodPartner._id,
    },
    process.env.JWT_SECRET,
  );
    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "none",
      secure: process.env.NODE_ENV === "production",
      maxAge: 24 * 60 * 60 * 1000,
    });

  res.status(200).json({
    message: "Food Partner Register Successfully",
    foodPartner: {
      id: foodPartner._id,
      email: foodPartner.email,
      name: foodPartner.name,
      restaurantName: foodPartner.restaurantName,
      phone: foodPartner.phone,
    },
  });
}

async function foodPartnerLogin(req, res) {
  const { email, password } = req.body;
  const foodPartner = await foodPartnerModel.findOne({ email });
  if (!foodPartner) {
    return res.status(401).json({ message: "Foodpartner not exists " });
  }
  const hashPassword = await bcrypt.compare(password, foodPartner.password);
  if (!hashPassword) {
    return res.status(401).json({ message: "Invalid email or passeword" });
  }
  const token = jwt.sign(
    {
      id: foodPartner._id,
    },
    process.env.JWT_SECRET,
  );
    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "none",
      secure: process.env.NODE_ENV === "production",
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: "/",
    });

  res.status(200).json({
    message: "foodPartner logged in successfully",
    token:token,
    foodpartner: {
      id: foodPartner._id,
      name: foodPartner.name,
      email: foodPartner.email,
    },
  });
}

async function foodPartnerLogout(req, res) {
  res.clearCookie("token");
  res.status(200).json({
    message: "Food Partner logout successfully",
  });
}

module.exports = {
  registerUser,
  loginUser,
  logoutUser,
  foodPartnerRegister,
  foodPartnerLogin,
  foodPartnerLogout,
};
