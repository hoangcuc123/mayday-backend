import express from "express";
import asyncHandler from "../middlewares/asyncHandler.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { requireRole } from "../middlewares/roleMiddleware.js";
import * as RoleController from "../controllers/RoleController.js";

const router = express.Router();

// Bắt buộc đăng nhập + role admin
router.use(authMiddleware);
router.use(requireRole("admin"));

// Tạo role
router.post("/", asyncHandler(RoleController.createRole));

// Lấy danh sách role
router.get("/", asyncHandler(RoleController.getRoles));

export default router;