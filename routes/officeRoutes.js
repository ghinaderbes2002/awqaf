import express from "express";
import {
  getAllOffices,
  getOfficesByDivision,
  createOffice,
  updateOffice,
  deleteOffice,
} from "../controllers/officeController.js";

const router = express.Router();

router.get("/", getAllOffices);
router.get("/division/:divisionId", getOfficesByDivision);
router.post("/", createOffice);
router.put("/:id", updateOffice);
router.delete("/:id", deleteOffice);

export default router;
