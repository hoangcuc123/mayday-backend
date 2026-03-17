import db from "../models/index.js";

export const seedRolePermissions = async () => {

    const admin = await db.Role.findOne({ where: { name: "admin" } });
    const doctor = await db.Role.findOne({ where: { name: "doctor" } });

    const permissions = await db.Permission.findAll();

    // admin có toàn quyền
    for (let p of permissions) {
        await db.RolePermission.findOrCreate({
            where: {
                role_id: admin.id,
                permission_id: p.id
            }
        });
    }

    // doctor chỉ có vài quyền
    const doctorPermissions = await db.Permission.findAll({
        where: {
            name: [
                "CREATE_PATIENT",
                "VIEW_PATIENT",
                "CREATE_MEDICAL_RECORD",
                "VIEW_MEDICAL_RECORD",
                "CREATE_UAS7",
                "VIEW_UAS7"
            ]
        }
    });

    for (let p of doctorPermissions) {
        await db.RolePermission.findOrCreate({
            where: {
                role_id: doctor.id,
                permission_id: p.id
            }
        });
    }

    console.log("Seed role permissions done");
};