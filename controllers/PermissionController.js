import db from "../models/index.js";

// Tạo permission
// [POST] /permissions 
export async function createPermission(req, res) {
    const { name, description } = req.body;

    if (!name) {
        return res.status(400).json({
            message: "Tên permission là bắt buộc"
        });
    }

    const existing = await db.Permission.findOne({
        where: { name }
    });

    if (existing) {
        return res.status(400).json({
            message: "Permission đã tồn tại"
        });
    }

    const permission = await db.Permission.create({
        name,
        description
    })

    return res.status(200).json({
        message: 'Tạo permission thành công',
        data: permission
    })
}

// Lấy danh sách permission
// [GET] /permissions 
export async function getPermissions(req, res) {
    const permissions = await db.Permission.findAll({
        include: {
            model: db.Permission,
            as: 'permissions',
            attributes: ['id', 'name']
        }
    });

    return res.status(200).json({
        message: 'Lấy danh sách permission thành công',
        data: permissions
    })

}