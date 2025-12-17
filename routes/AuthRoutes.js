import express from "express";
import asyncHandler from "../middlewares/asyncHandler.js";
import validate from "../middlewares/validate.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { requireAdmin } from "../middlewares/roleMiddleware.js";

import * as AuthController from "../controllers/AuthController.js";
import * as MedicalRecordController from '../controllers/MedicalRecordController.js'
import * as TemplateController from '../controllers/TemplateController.js'

import RegisterRequest from "../dtos/requests/login/RegisterRequest.js";
import LoginRequest from "../dtos/requests/login/LoginRequest.js";
import ChangePasswordRequest from "../dtos/requests/login/ChangePasswordRequest.js";

import CreateMedicalRecordRequest from "../dtos/requests/medicalrecord/CreateMedicalRecordRequest.js";
import UpdateMedicalRecordRequest from "../dtos/requests/medicalrecord/UpdateMedicalRecordRequest.js";

import CreateQuestionRequest from "../dtos/requests/template/CreateQuestionRequest.js";
import UpdateQuestionRequest from "../dtos/requests/template/UpdateQuestionRequest.js";
import CreateSectionRequest from "../dtos/requests/template/CreateSectionRequest.js";
import CreateTemplateRequest from "../dtos/requests/template/CreateTemplateRequest.js";
import UpdateTemplateRequest from "../dtos/requests/template/UpdateTemplateRequest.js";
import GetTemplateRequest from "../dtos/requests/template/GetTemplateRequest.js";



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