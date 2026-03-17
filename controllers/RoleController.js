import db from "../models/index.js";

// Tạo role
// [POST] /roles 
export async function createRole(req, res) {
    const { name, description } = req.body;

    if (!name) {
        return res.status(400).json({
            message: "Tên role là bắt buộc"
        });
    }

    const existing = await db.Role.findOne({
        where: { name }
    });

    if (existing) {
        return res.status(400).json({
            message: "Role đã tồn tại"
        });
    }

    const role = await db.Role.create({
        name,
        description
    })

    return res.status(200).json({
        message: 'Tạo role thành công',
        data: role
    })
}

// Lấy danh sách role
// [GET] /roles 
export async function getRoles(req, res) {
    const roles = await db.Role.findAll({
        include: {
            model: db.Permission,
            as: 'permissions',
            attributes: ['id', 'name']
        }
    });

    return res.status(200).json({
        message: 'Lấy danh sách role thành công',
        data: roles
    })

}