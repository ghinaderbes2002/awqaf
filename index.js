import express from "express";
import cors from "cors"; // ✅ استيراد CORS
import { PrismaClient } from "@prisma/client";
import directorateRoutes from "./routes/directorateRoutes.js";
import departmentRoutes from "./routes/departmentRoutes.js";
import divisionRoutes from "./routes/divisionRoutes.js";
import officeRoutes from "./routes/officeRoutes.js";
import employeeRoutes from "./routes/employeeRoutes.js";

const app = express();
const prisma = new PrismaClient();

// ✅ إعدادات CORS
app.use(
  cors({
    origin: "http://localhost:5173", // رابط الـ Frontend
    methods: ["GET", "POST", "PUT", "DELETE"], // السماح بهذه الطلبات
    credentials: true, // لو بدك ترسل كوكيز
  })
);

app.use(express.json());

// مسار رئيسي لتجربة السيرفر
app.get("/", (req, res) => {
  res.send("Awqaf System API is running ✅");
});

// ربط المسارات
app.use("/directorates", directorateRoutes);
app.use("/departments", departmentRoutes);
app.use("/divisions", divisionRoutes);
app.use("/offices", officeRoutes);
app.use("/employees", employeeRoutes);

app.listen(3000, () => console.log("✅ Server running on port 3000"));
