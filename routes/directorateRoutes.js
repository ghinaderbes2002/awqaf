import express from "express";
import {
  getDirectorate,
  createOrUpdateDirectorate,
} from "../controllers/directorateController.js";

const router = express.Router();

// GET واحد فقط
router.get("/", getDirectorate);

// POST / PUT => إنشاء أو تعديل المديريات
router.post("/", createOrUpdateDirectorate);
router.put("/", createOrUpdateDirectorate);

export default router;
