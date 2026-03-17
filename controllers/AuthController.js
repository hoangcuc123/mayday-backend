import argon2 from "argon2";
import jwt from "jsonwebtoken";
import db from "../models/index.js";
import ResponseUser from "../dtos/responses/user/ResponseUser.js";

// ================= REGISTER =================
export async function register(req, res) {
    try {
        const { username, email, password, fullname } = req.body;

        if (!username || !email || !password || !fullname) {
            return res.status(400).json({
                message: "Thiếu thông tin"
            });
        }

        const exist = await db.User.findOne({
            where: {
                [db.Sequelize.Op.or]: [{ email }, { username }]
            }
        });

        if (exist) {
            return res.status(409).json({
                message: "Email hoặc username đã tồn tại"
            });
        }

        const password_hash = await argon2.hash(password);

        const patientRole = await db.Role.findOne({
            where: { name: "patient" }
        });

        if (!patientRole) {
            return res.status(500).json({
                message: "Chưa có role patient"
            });
        }

        const user = await db.User.create({
            username,
            email,
            password_hash,
            fullname,
            role_id: patientRole.id
        });

        return res.status(201).json({
            message: "Đăng ký thành công",
            data: new ResponseUser(user)
        });

    } catch (error) {
        return res.status(500).json({
            message: "Lỗi server",
            error: error.message
        });
    }
}

// ================= ADMIN CREATE USER =================
export async function createUserByAdmin(req, res) {
    try {
        const { email, password, role, ...rest } = req.body;

        if (!email || !password || !role) {
            return res.status(400).json({
                message: "Thiếu email / password / role"
            });
        }

        const roleData = await db.Role.findOne({
            where: { name: role }
        });

        if (!roleData) {
            return res.status(400).json({
                message: "Role không hợp lệ"
            });
        }

        const password_hash = await argon2.hash(password);

        const user = await db.User.create({
            email,
            password_hash,
            role_id: roleData.id,
            ...rest
        });

        return res.status(201).json({
            message: "Tạo user thành công",
            data: new ResponseUser(user)
        });

    } catch (error) {
        return res.status(500).json({
            message: "Lỗi server",
            error: error.message
        });
    }
}

// ================= LOGIN =================
export async function login(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email và mật khẩu không được để trống"
            });
        }

        const user = await db.User.findOne({
            where: { email },
            include: [
                {
                    model: db.Role,
                    as: "role",
                    attributes: ["id", "name"]
                }
            ]
        });

        if (!user) {
            return res.status(401).json({
                message: "Email không đúng"
            });
        }

        const match = await argon2.verify(user.password_hash, password);

        if (!match) {
            return res.status(401).json({
                message: "Mật khẩu không đúng"
            });
        }

        const payload = {
            id: user.id,
            email: user.email,
            role: user.role?.name
        };

        const token = jwt.sign(
            payload,
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES_IN || "1d"
            }
        );

        return res.status(200).json({
            message: "Đăng nhập thành công",
            token,
            user: {
                id: user.id,
                email: user.email,
                fullname: user.fullname,
                role: user.role?.name,
                is_admin: user.role?.name === "admin"
            }
        });

    } catch (error) {
        return res.status(500).json({
            message: "Lỗi server",
            error: error.message
        });
    }
}

// ================= CHANGE PASSWORD =================
export async function changePassword(req, res) {
    try {
        const { oldPassword, newPassword } = req.body;
        const userId = req.user.id;

        const user = await db.User.findByPk(userId);

        if (!user) {
            return res.status(404).json({
                message: "User không tồn tại"
            });
        }

        const match = await argon2.verify(user.password_hash, oldPassword);

        if (!match) {
            return res.status(401).json({
                message: "Mật khẩu cũ không đúng"
            });
        }

        const newPasswordHash = await argon2.hash(newPassword);

        await user.update({
            password_hash: newPasswordHash
        });

        return res.status(200).json({
            message: "Đổi mật khẩu thành công"
        });

    } catch (error) {
        return res.status(500).json({
            message: "Lỗi server",
            error: error.message
        });
    }
}