import express from "express";
import asyncHandler from "../middlewares/asyncHandler.js";
import validate from "../middlewares/validate.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { requireAdmin } from "../middlewares/roleMiddleware.js";

import * as TemplateController from "../controllers/TemplateController.js";

import CreateTemplateRequest from "../dtos/requests/template/CreateTemplateRequest.js";
import UpdateTemplateRequest from "../dtos/requests/template/UpdateTemplateRequest.js";
import GetTemplateRequest from "../dtos/requests/template/GetTemplateRequest.js";

import CreateSectionRequest from "../dtos/requests/template/CreateSectionRequest.js";
import CreateQuestionRequest from "../dtos/requests/template/CreateQuestionRequest.js";
import UpdateQuestionRequest from "../dtos/requests/template/UpdateQuestionRequest.js";

const router = express.Router();

// Tất cả routes đều cần authentication và chỉ admin
router.use(authMiddleware);
router.use(requireAdmin);

// Tạo template hoàn chỉnh (Template + Sections + Questions + Options)
router.post("/",
    validate(CreateTemplateRequest),
    asyncHandler(TemplateController.createTemplate)
);
// Lấy danh sách templates
router.get("/all",
    validate(GetTemplateRequest),
    asyncHandler(TemplateController.getTemplates)
);
// Lấy chi tiết template (sections, questions, options)
router.get("/:id",
    asyncHandler(TemplateController.getTemplateById)
);
// Sửa thông tin template 
router.put("/:id",
    validate(UpdateTemplateRequest),
    asyncHandler(TemplateController.updateTemplate)
);
// Xóa template
router.delete("/:id",
    asyncHandler(TemplateController.deleteTemplate)
);

// routes section
router.post("/sections",
    validate(CreateSectionRequest),
    asyncHandler(TemplateController.createSection)
);
router.put("/sections/:id",
    asyncHandler(TemplateController.updateSection)
);
router.delete("/sections/:id",
    asyncHandler(TemplateController.deleteSection)
);

// routes question
router.post("/questions",
    validate(CreateQuestionRequest),
    asyncHandler(TemplateController.createQuestion)
);
router.put("/questions/:id",
    validate(UpdateQuestionRequest),
    asyncHandler(TemplateController.updateQuestion)
);
router.delete("/questions/:id",
    asyncHandler(TemplateController.deleteQuestion)
);

export default router;