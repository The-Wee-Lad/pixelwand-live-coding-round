import { Router } from "express";
import { getDirectories, testController } from "../controllers/test.controller.js";

const router = Router();

router.route("/getDirectories").post(getDirectories);
router.route("/getAll").get(testController.getAllData);

export default router;