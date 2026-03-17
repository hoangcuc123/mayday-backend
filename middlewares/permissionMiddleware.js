import db from "../models/index.js";

export const requirePermission = (permissionCode) => {

    return async (req, res, next) => {

        const user = await db.User.findByPk(req.user.id, {
            include: {
                model: db.Role,
                as: "role",
                include: {
                    model: db.Permission,
                    as: "permissions"
                }
            }
        });

        if (!user) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const permissions = user.role.permissions.map(p => p.code);

        if (!permissions.includes(permissionCode)) {
            return res.status(403).json({
                message: "Bạn không có quyền"
            });
        }

        next();

    };

};