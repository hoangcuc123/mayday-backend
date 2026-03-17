import express from "express";
import asyncHandler from "../middlewares/asyncHandler.js";
import validate from "../middlewares/validate.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

import * as AuthController from "../controllers/AuthController.js";

import RegisterRequest from "../dtos/requests/login/RegisterRequest.js";
import LoginRequest from "../dtos/requests/login/LoginRequest.js";
import ChangePasswordRequest from "../dtos/requests/login/ChangePasswordRequest.js";


const router = express.Router();

// routes đăng nhập, đăng ký, thay đổi mật khẩu
router.post("/register",
    validate(RegisterRequest),
    asyncHandler(AuthController.register)
);
router.post("/login",
    validate(LoginRequest),
    asyncHandler(AuthController.login)
);
// Tất cả routes từ đây trở xuống đều cần đăng nhập
router.use(authMiddleware);
router.put("/change-password",
    validate(ChangePasswordRequest),
    asyncHandler(AuthController.changePassword)
);

router.post(
    "/admin",
    validate(RegisterRequest),
    asyncHandler(AuthController.createUserByAdmin)
);

export default router;
