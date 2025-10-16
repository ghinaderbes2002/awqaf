import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// 📋 جلب كل الموظفين مع معلومات المكتب والشعبة والدائرة والمديرية
export const getAllEmployees = async (req, res) => {
  try {
    const employees = await prisma.employee.findMany({
      include: {
        office: {
          include: {
            division: {
              include: {
                department: { include: { directorate: true } },
              },
            },
          },
        },
      },
    });
    res.json(employees);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 🏢 جلب الموظفين التابعين لمكتب معيّن
export const getEmployeesByOffice = async (req, res) => {
  try {
    const { officeId } = req.params;
    const employees = await prisma.employee.findMany({
      where: { officeId: Number(officeId) },
    });
    res.json(employees);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ➕ إضافة موظف جديد
export const createEmployee = async (req, res) => {
  try {
    const { name, position, phone, officeId, note } = req.body; // ✅ أضفنا note

    const newEmployee = await prisma.employee.create({
      data: {
        name,
        position,
        phone,
        officeId: officeId ? Number(officeId) : null,
        note, // ✅ حفظ الملاحظة
      },
    });

    res.json(newEmployee);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✏️ تعديل بيانات موظف
export const updateEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, position, phone, officeId, note } = req.body; // ✅ أضفنا note

    const updated = await prisma.employee.update({
      where: { id: Number(id) },
      data: {
        name,
        position,
        phone,
        officeId: officeId ? Number(officeId) : null,
        note, // ✅ تعديل الملاحظة
      },
    });

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 🗑️ حذف موظف
export const deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.employee.delete({
      where: { id: Number(id) },
    });

    res.json({ message: "Employee deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
