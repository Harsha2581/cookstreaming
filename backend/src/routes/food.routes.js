const express = require("express");
const foodController = require("../controllers/food.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const router = express.Router();
const multer = require("multer");
const upload = multer({
  storage: multer.memoryStorage(),
});

// POST /api/food/[protected]
router.post(
  "/",
  authMiddleware.authFoodPartnerMiddleware,
  upload.single("video"),
  foodController.createFood
);

//GET /api/food/public [protected ]
//while we are scolling through the food items we will keep on fetching the data from user more food items

router.get("/", authMiddleware.authUserMiddleware, foodController.getFoodItems);

module.exports = router;
