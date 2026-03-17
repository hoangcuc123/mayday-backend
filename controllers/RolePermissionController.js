import db from "../models/index.js";

// ================= [POST] /admin/role-permissions =================
// Gán permission cho role
export async function assignPermission(req, res) {
    try {

        const { role_id, permission_id } = req.body;

        if (!role_id || !permission_id) {
            return res.status(400).json({
                message: "role_id và permission_id là bắt buộc"
            });
        }

        const role = await db.Role.findByPk(role_id);
        if (!role) {
            return res.status(404).json({
                message: "Role không tồn tại"
            });
        }

        const permission = await db.Permission.findByPk(permission_id);
        if (!permission) {
            return res.status(404).json({
                message: "Permission không tồn tại"
            });
        }

        const existing = await db.RolePermission.findOne({
            where: { role_id, permission_id }
        });

        if (existing) {
            return res.status(409).json({
                message: "Permission đã được gán cho role này"
            });
        }

        const rolePermission = await db.RolePermission.create({
            role_id,
            permission_id
        });

        return res.status(201).json({
            message: "Gán permission cho role thành công",
            data: rolePermission
        });

    } catch (error) {
        return res.status(500).json({
            message: "Lỗi server",
            error: error.message
        });
    }
}

// ================= [GET] /admin/role-permissions =================
// Danh sách role + permissions
export async function getRolePermissions(req, res) {
    try {

        const roles = await db.Role.findAll({
            include: [
                {
                    model: db.Permission,
                    as: "permissions",
                    attributes: ["id", "name"]
                }
            ],
            order: [["created_at", "DESC"]]
        });

        return res.status(200).json({
            message: "Lấy danh sách role và permission thành công",
            data: roles
        });

    } catch (error) {
        return res.status(500).json({
            message: "Lỗi server",
            error: error.message
        });
    }
}

// ================= [GET] /admin/roles/:id/permissions =================
// Chi tiết permission của 1 role
export async function getPermissionsByRole(req, res) {
    try {

        const { id } = req.params;

        const role = await db.Role.findByPk(id, {
            include: [
                {
                    model: db.Permission,
                    as: "permissions",
                    attributes: ["id", "name"]
                }
            ]
        });

        if (!role) {
            return res.status(404).json({
                message: "Role không tồn tại"
            });
        }

        return res.status(200).json({
            message: "Lấy permission của role thành công",
            data: role
        });

    } catch (error) {
        return res.status(500).json({
            message: "Lỗi server",
            error: error.message
        });
    }
}

// ================= [DELETE] /admin/role-permissions =================
// Xóa permission khỏi role
export async function removePermission(req, res) {
    try {

        const { role_id, permission_id } = req.body;

        if (!role_id || !permission_id) {
            return res.status(400).json({
                message: "role_id và permission_id là bắt buộc"
            });
        }

        const deleted = await db.RolePermission.destroy({
            where: { role_id, permission_id }
        });

        if (!deleted) {
            return res.status(404).json({
                message: "Không tìm thấy permission trong role"
            });
        }

        return res.status(200).json({
            message: "Xóa permission khỏi role thành công"
        });

    } catch (error) {
        return res.status(500).json({
            message: "Lỗi server",
            error: error.message
        });
    }
}