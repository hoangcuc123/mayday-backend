import argon2 from 'argon2'
import jwt from 'jsonwebtoken'
import db from "../models/index.js";
import ResponseUser from "../dtos/responses/user/ResponseUser.js";

export async function register(req, res) {
    const { email, password, ...rest } = req.body;

    const existing = await db.User.findOne({ where: { email } });
    if (existing) {
        return res.status(409).json({
            message: 'Email đã được sử dụng'
        });
    }
    const password_hash = await argon2.hash(password);

    const user = await db.User.create({
        ...rest,
        email,
        password_hash
    });

    return res.status(201).json({
        message: 'Đăng ký thành công',
        data: new ResponseUser(user),
    });
}
export async function login(req, res) {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            message: 'Email và mật khẩu không được để trống'
        });
    }

    const user = await db.User.findOne({ where: { email } });
    if (!user) {
        return res.status(401).json({
            message: 'Email hoặc mật khẩu không đúng'
        });
    }
    if (!user.password_hash) {
        console.error('User không có password_hash:', user.id);
        return res.status(500).json({
            message: 'Lỗi hệ thống'
        });
    }

    // hash trước, password sau
    const match = await argon2.verify(user.password_hash, password);

    if (!match) {
        console.log("Kiem tra email, matkhau")
        return res.status(401).json({
            message: 'Email hoặc mật khẩu không đúng'
        });
    }

    const payload = { id: user.id, email: user.email };
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN || "1d"
    });

    return res.status(200).json({
        message: 'Đăng nhập thành công',
        token,
        data: new ResponseUser(user)
    });
}