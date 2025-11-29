import express from "express";
import asyncHandler from "../middlewares/asyncHandler.js";
import validate from "../middlewares/validate.js";
import { register, login } from "../controllers/AuthController.js";
import { RegisterSchema, LoginSchema } from "../dtos/requests/AuthSchemas.js";

const router = express.Router();

router.post("/register", validate(RegisterSchema), asyncHandler(register));
router.post("/login", validate(LoginSchema), asyncHandler(login));

export default router;