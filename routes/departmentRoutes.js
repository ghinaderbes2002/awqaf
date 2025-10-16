import express from "express";
import {
  getAllDepartments,
  getDepartmentsByDirectorate,
  createDepartment,
  updateDepartment,
  deleteDepartment,
} from "../controllers/departmentController.js";

const router = express.Router();

router.get("/", getAllDepartments);
router.get("/directorate/:directorateId", getDepartmentsByDirectorate);
router.post("/", createDepartment);
router.put("/:id", updateDepartment);
router.delete("/:id", deleteDepartment);

export default router;
