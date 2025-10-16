import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// 📋 جلب كل المكاتب مع معلومات الشعبة والدائرة والمديرية
export const getAllOffices = async (req, res) => {
  try {
    const offices = await prisma.office.findMany({
      include: {
        division: {
          include: {
            department: {
              include: { directorate: true },
            },
          },
        },
        employees: true,
      },
    });
    res.json(offices);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 🏢 جلب المكاتب التابعة لشعبة معيّنة
export const getOfficesByDivision = async (req, res) => {
  try {
    const { divisionId } = req.params;
    const offices = await prisma.office.findMany({
      where: { divisionId: Number(divisionId) },
      include: { employees: true },
    });
    res.json(offices);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ➕ إنشاء مكتب جديد ضمن شعبة
export const createOffice = async (req, res) => {
  try {
    const { name, divisionId, note } = req.body; // ✅ أضفنا note

    const newOffice = await prisma.office.create({
      data: {
        name,
        divisionId: divisionId ? Number(divisionId) : null, // ممكن يكون null
        note, // ✅ حفظ الملاحظة
      },
    });

    res.json(newOffice);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✏️ تعديل مكتب
export const updateOffice = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, divisionId, note } = req.body; // ✅ أضفنا note

    const updated = await prisma.office.update({
      where: { id: Number(id) },
      data: {
        name,
        divisionId: divisionId ? Number(divisionId) : null,
        note, // ✅ تعديل الملاحظة
      },
    });

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 🗑️ حذف مكتب
export const deleteOffice = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.office.delete({
      where: { id: Number(id) },
    });

    res.json({ message: "Office deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
