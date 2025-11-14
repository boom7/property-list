import express from "express";
import * as controller from "../controllers/propertyController.js";

const router = express.Router();

router.get("/", controller.getProperties);

export default router;
