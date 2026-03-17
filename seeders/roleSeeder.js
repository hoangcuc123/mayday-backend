import db from "../models/index.js";

export const seedRoles = async () => {

    const roles = [
        { name: "admin" },
        { name: "doctor" },
        { name: "patient" }
    ];

    for (let r of roles) {
        await db.Role.findOrCreate({
            where: { name: r.name },
            defaults: r
        });
    }

    console.log("Seed roles done");
};