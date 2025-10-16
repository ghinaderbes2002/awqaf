import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// 📋 جلب كل الدوائر مع المديريات التابعة إلها
export const getAllDepartments = async (req, res) => {
  try {
    const departments = await prisma.department.findMany({
      include: { directorate: true, divisions: true },
    });
    res.json(departments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 🏢 جلب الدوائر الخاصة بمديرية معيّنة
export const getDepartmentsByDirectorate = async (req, res) => {
  try {
    const { directorateId } = req.params;
    const departments = await prisma.department.findMany({
      where: { directorateId: Number(directorateId) },
      include: { divisions: true },
    });
    res.json(departments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ➕ إنشاء دائرة جديدة ضمن مديرية
export const createDepartment = async (req, res) => {
  try {
    const { name, directorateId, note } = req.body; // ✅ أضفنا note

    const newDepartment = await prisma.department.create({
      data: {
        name,
        directorateId: Number(directorateId),
        note, // ✅ حفظ الملاحظة
      },
    });

    res.json(newDepartment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✏️ تعديل دائرة
export const updateDepartment = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, directorateId, note } = req.body; // ✅ أضفنا note

    const updated = await prisma.department.update({
      where: { id: Number(id) },
      data: {
        name,
        directorateId: Number(directorateId),
        note, // ✅ تعديل الملاحظة
      },
    });

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 🗑️ حذف دائرة
export const deleteDepartment = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.department.delete({
      where: { id: Number(id) },
    });

    res.json({ message: "Department deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
