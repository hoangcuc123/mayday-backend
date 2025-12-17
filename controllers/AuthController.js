import argon2 from 'argon2'
import jwt from 'jsonwebtoken'
import db from "../models/index.js";
import ResponseUser from "../dtos/responses/user/ResponseUser.js";
// Đăng ký [POST] /auth/register
export async function register(req, res) {
    const {
        username,
        email,
        password,
        fullname,
        phone,
        birthday
    } = req.body;

    if (!username || !email || !password || !fullname) {
        return res.status(400).json({
            message: 'username, email, password, fullname là bắt buộc'
        });
    }

    const exist = await db.User.findOne({
        where: {
            [db.Sequelize.Op.or]: [
                { email },
                { username }
            ]
        }
    });

    if (exist) {
        return res.status(409).json({
            message: 'Email hoặc username đã tồn tại'
        });
    }

    const password_hash = await argon2.hash(password);

    const user = await db.User.create({
        username,
        email,
        password_hash,
        fullname,
        phone,
        birthday,
        role_type: 'patient'
    });

    return res.status(201).json({
        message: 'Đăng ký thành công',
        data: new ResponseUser(user)
    });
}



// Admin tạo admin/doctor
export async function createUserByAdmin(req, res) {
    const {
        email,
        password,
        role_type,
        ...rest
    } = req.body;
    if (!['patient', 'doctor', 'admin'].includes(role_type)) {
        return res.status(400).json({
            message: 'Role không hợp lệ'
        })
    }
    const password_hash = await argon2.hash(password);
    const user = await db.User.create({
        email,
        password_hash,
        role_type,
        ...rest
    })
    return res.status(200).json({
        message: 'Đăng ký thành công',
        data: new ResponseUser(user)
    })
}
// Đăng nhập
export async function login(req, res) {
    const { email, password } = req.body;
    // Nếu không có email hoặc mật khẩu 
    if (!email || !password) {
        return res.status(400).json({
            message: 'Email và mật khẩu không được để trống'
        })
    }
    const user = await db.User.findOne({
        where: { email }
    })
    if (!user) {
        return res.status(401).json({
            message: 'Email không đúng'
        })
    }
    // Kiểm tra password_hash có tồn tại không
    if (!user.password_hash) {
        console.error('User không có password_hash', user.id);
        return res.statuṣ(500).json({
            message: 'Lỗi hệ thống'
        })
    }
    // So sánh password nhập vào với password_hash trong DB
    const match = await argon2.verify(user.password_hash, password)
    if (!match) {
        console.log('Kiểm tra mật khẩu')
        return res.status(200).json({
            message: 'Mật khẩu không đúng'
        })
    }

    // Nhét payload chứa id, email của user vào token 
    const payload = {
        id: user.id,
        email: user.email,
        role_type: user.role_type,
        full_name: user.full_name
    }
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN || '1d'
    })
    return res.status(200).json({
        message: 'Đăng nhập thành công',
        token,
        user: {
            id: user.id,
            email: user.email,
            role_type: user.role_type,
            full_name: user.full_name,
            is_admin: user.role_type === 'admin'
        }
    })
}
// Đổi mật khẩu 
export async function changePassword(req, res) {
    const { oldPassword, newPassword } = req.body
    const userId = req.user.id
    const user = await db.User.findByPk(userId);
    if (!user) {
        return res.status(404).json({
            message: 'User không tồn tại'
        })
    }
    const match = await argon2.verify(user.password_hash, oldPassword)
    if (!match) {
        return res.status(401).json({
            message: 'Mật khẩu cũ không đúng'
        })
    }
    const newPasswordHash = await argon2.hash(newPassword)
    await user.update({
        password_hash: newPasswordHash
    })
    return res.status(200).json({
        message: 'Đổi mật khẩu thành công'
    })
}