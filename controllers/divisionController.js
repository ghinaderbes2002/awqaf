import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// 📋 جلب كل الشعب مع معلومات الدائرة والمديرية
export const getAllDivisions = async (req, res) => {
  try {
    const divisions = await prisma.division.findMany({
      include: {
        department: {
          include: { directorate: true },
        },
      },
    });
    res.json(divisions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 🏢 جلب الشعب التابعة لدائرة معيّنة
export const getDivisionsByDepartment = async (req, res) => {
  try {
    const { departmentId } = req.params;
    const divisions = await prisma.division.findMany({
      where: { departmentId: Number(departmentId) },
      include: { department: true },
    });
    res.json(divisions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ➕ إنشاء شعبة جديدة
export const createDivision = async (req, res) => {
  try {
    const { name, departmentId, note } = req.body; // ✅ أضفنا note

    const newDivision = await prisma.division.create({
      data: {
        name,
        departmentId: Number(departmentId),
        note, // ✅ حفظ الملاحظة
      },
    });

    res.json(newDivision);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✏️ تعديل شعبة
export const updateDivision = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, departmentId, note } = req.body; // ✅ أضفنا note

    const updated = await prisma.division.update({
      where: { id: Number(id) },
      data: {
        name,
        departmentId: Number(departmentId),
        note, // ✅ تعديل الملاحظة
      },
    });

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 🗑️ حذف شعبة
export const deleteDivision = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.division.delete({
      where: { id: Number(id) },
    });

    res.json({ message: "Division deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
