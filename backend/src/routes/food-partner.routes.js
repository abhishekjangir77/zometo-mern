const express = require("express")
const { authUserMiddleware } = require("../middleware/auth.middleware")
const {getFoodPartnerById} = require("../controller/foodPartner.controller")



const router = express.Router()

/* api = /api/food-partner/:id */

router.get("/:id"  , getFoodPartnerById)

module.exports = router