import db from "../models/index.js";

export const seedPermissions = async () => {

    const permissions = [
        { name: "CREATE_USER", description: "Tạo user" },
        { name: "UPDATE_USER", description: "Sửa user" },
        { name: "DELETE_USER", description: "Xóa user" },

        { name: "CREATE_PATIENT", description: "Tạo bệnh nhân" },
        { name: "VIEW_PATIENT", description: "Xem bệnh nhân" },
        { name: "UPDATE_PATIENT", description: "Sửa bệnh nhân" },

        { name: "CREATE_MEDICAL_RECORD", description: "Tạo bệnh án" },
        { name: "VIEW_MEDICAL_RECORD", description: "Xem bệnh án" },

        { name: "CREATE_UAS7", description: "Chấm điểm UAS7" },
        { name: "VIEW_UAS7", description: "Xem điểm UAS7" }
    ];

    for (let p of permissions) {
        await db.Permission.findOrCreate({
            where: { name: p.name },
            defaults: p
        });
    }

    console.log("Seed permissions done");
};