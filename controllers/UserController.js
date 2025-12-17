import ResponseUser from "../dtos/responses/user/ResponseUser.js";
import db from "../models/index.js";
import argon2 from 'argon2'
// [POST] /admin/users
export async function createUser(req, res) {
    const {
        email,
        password,
        fullname,
        phone,
        role_type
    } = req.body;
    // 1. Yêu cầu buộc phải nhập đủ 3 trường
    if (!email || !password || !role_type) {
        return res.status(400).json({
            message: 'email, password, role_type là bắt buộc'
        })
    }
    // 2. Chỉ cho phép tạo 2 đối tương là doctor và patients (admin sẽ là người tạo)
    const allowRoles = ['doctor', 'patient']
    if (!allowRoles.includes(role_type)) {
        return res.status(400).json({
            message: 'Role không hợp lệ'
        })
    }
    // 3. kiểm tra có trùng email không
    const userExists = await db.User.findOne({
        where: { email }
    })
    if (userExists) {
        return res.status(409).json({
            message: 'email đã tồn tại'
        })
    }
    // 4. Hash password
    const password_hash = await argon2.hash(password);
    // 5. Tạo người dùng mới
    const user = await db.User.create({
        username,
        password_hash,
        role_type,
        fullname,
        phone
        // is_active: true (BỔ SUNG VÀO BẢNG USERS)
    });
    return res.status(201).json({
        message: 'Tạo người dùng thành công',
        data: new ResponseUser(user)
    })
}

// [GET] /admin/users
export async function getUsers(req, res) {
    const { page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;
    const users = await db.User.findAll({
        limit: limit,
        offset: offset,
        order: [['order', 'ASC'], ['created_at', 'DESC']],
        attributes: ['id', 'fullname', 'role_type']
    });
    return res.status(200).json({
        message: 'Lấy danh sách người dùng thành công',
        data: users,
        currentPage: parseInt(page, 10),
    })
}

// [GET] /admin/users/:id
export async function getUserById(req, res) {
    const { id } = req.params;
    const user = await db.User.findByPk(id);
    if (!user) {
        return res.status(404).json({
            message: 'Không tìm thấy người dùng'
        })
    }
    return res.status(200).json({
        message: 'Lấy thông tin chi tiết người dùng thành công',
        data: user
    })
}

// [PUT] /admin/users/:id
export async function updateUser(req, res) {
    const { id } = req.params;
    const { fullname, email, phone, role_type } = req.body;
    const user = await db.User.findByPk(id);
    if (!user) {
        return res.status(404).json({
            message: 'Không tìm thấy người dùng'
        })
    };
    await user.update({
        fullname,
        email,
        phone,
        role_type,
    });
    return res.status(200).json({
        message: 'Sửa thông tin người dùng thành công',
        data: user
    })
}

// [DELETE] /admin/users/:id
export async function deleteUser(req, res) {
    const { id } = req.params;
    const user = await db.User.findByPk(id);
    if (!user) {
        return res.status(404).json({
            message: 'Không tìm thấy người dùng'
        })
    }
    await user.destroy();
    return res.status(200).json({
        message: 'Xóa người dùng thành công'
    })
}