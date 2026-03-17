import express from "express";
import asyncHandler from "../middlewares/asyncHandler.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { requireAdmin } from "../middlewares/roleMiddleware.js";
import * as RolePermissionController from "../controllers/RolePermissionController.js";

const router = express.Router();

// Bắt buộc đăng nhập + admin
router.use(authMiddleware);
router.use(requireAdmin);

// Gán permission cho role
router.post("/", asyncHandler(RolePermissionController.assignPermission));

// Lấy danh sách tất cả role + permissions
router.get("/", asyncHandler(RolePermissionController.getRolePermissions));

// Lấy permission của 1 role
router.get("/role/:id", asyncHandler(RolePermissionController.getPermissionsByRole));

// Xóa permission khỏi role
router.delete("/", asyncHandler(RolePermissionController.removePermission));

export default router;