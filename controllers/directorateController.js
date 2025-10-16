import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// 🕌 جلب مديرية واحدة فقط
export const getDirectorate = async (req, res) => {
  try {
    let directorate = await prisma.directorate.findFirst({
      include: { departments: true },
    });

    // لو ما في مديرية، ننشئ واحدة افتراضية
    if (!directorate) {
      directorate = await prisma.directorate.create({
        data: { name: "Default Directorate" },
      });
    }

    res.json(directorate);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ➕ تعديل أو إنشاء المديريات
export const createOrUpdateDirectorate = async (req, res) => {
  try {
    const { name, address, note } = req.body;

    let directorate = await prisma.directorate.findFirst();
    if (directorate) {
      // تحديث المديرية الموجودة
      directorate = await prisma.directorate.update({
        where: { id: directorate.id },
        data: { name, address, note },
      });
    } else {
      // إنشاء مديرية جديدة
      directorate = await prisma.directorate.create({
        data: { name, address, note },
      });
    }

    res.json(directorate);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
