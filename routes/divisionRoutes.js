import express from "express";
import {
  getAllDivisions,
  getDivisionsByDepartment,
  createDivision,
  updateDivision,
  deleteDivision,
} from "../controllers/divisionController.js";

const router = express.Router();

router.get("/", getAllDivisions);
router.get("/department/:departmentId", getDivisionsByDepartment);
router.post("/", createDivision);
router.put("/:id", updateDivision);
router.delete("/:id", deleteDivision);

export default router;
