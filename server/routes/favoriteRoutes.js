import express from "express";
import * as controller from "../controllers/favoriteController.js";

const router = express.Router();

router.get("/:userId", controller.getFavorites);
router.post("/:userId", controller.toggleFavorite);

export default router;
