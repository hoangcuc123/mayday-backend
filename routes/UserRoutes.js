import express from "express";
import asyncHandler from "../middlewares/asyncHandler.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { requireAdmin } from "../middlewares/roleMiddleware.js";
import * as UserController from "../controllers/UserController.js";

const router = express.Router();

router.use(authMiddleware);
router.use(requireAdmin);

router.post("/", asyncHandler(UserController.createUser));
router.get("/", asyncHandler(UserController.getUsers));
router.get("/:id", asyncHandler(UserController.getUserById));
router.put("/:id", asyncHandler(UserController.updateUser));
router.delete("/:id", asyncHandler(UserController.deleteUser));

export default router;