import express from "express";
import asyncHandler from "../middlewares/asyncHandler.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { requireAdmin } from "../middlewares/roleMiddleware.js";
import * as PermissionController from "../controllers/PermissionController.js";

const router = express.Router();

// Bắt buộc đăng nhập + admin
router.use(authMiddleware);
router.use(requireAdmin);

// Tạo permission
router.post("/", asyncHandler(PermissionController.createPermission));

// Lấy danh sách permission
router.get("/", asyncHandler(PermissionController.getPermissions));

export default router;