const express = require("express");
const multer = require("multer");

const { createFood, getFoodItems ,savefood ,likefood ,getLikedItems ,getSavedItems } = require("../controller/food.controller");
const {
  foodPartnerAuth,
  authUserMiddleware,
} = require("../middleware/auth.middleware");
const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
});

router.post("/", foodPartnerAuth, upload.single("video"), createFood);

router.get("/get-items", getFoodItems);

router.post("/like", authUserMiddleware, likefood);
router.post("/save", authUserMiddleware, savefood);
router.get("/liked", authUserMiddleware, getLikedItems)
router.get("/saved", authUserMiddleware, getSavedItems)

module.exports = router;
