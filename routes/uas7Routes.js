import express from "express";
import asyncHandler from "../middlewares/asyncHandler.js";
import validate from "../middlewares/validate.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";


import * as uas7ScoreController from "../controllers/uas7ScoreController.js";

import CreateUas7ScoreRequest from "../dtos/requests/uas7/CreateUas7ScoreRequest.js";
import UpdateUas7ScoreRequest from "../dtos/requests/uas7/UpdateUas7ScoreRequest.js";
import GetPatientUas7Request from "../dtos/requests/uas7/GetPatientUas7Request.js";

const router = express.Router();
router.use(authMiddleware);


// Tạo điểm UAS7
router.post("/",
    validate(CreateUas7ScoreRequest),
    asyncHandler(uas7ScoreController.createuas7Score)
);

// Lấy danh sách điểm theo bệnh nhân
router.get("/patient/:patientId",
    validate(GetPatientUas7Request),
    asyncHandler(uas7ScoreController.getPatientuas7Scores)
);

// Tính điểm UAS7 trong 7 ngày
router.get("/week/:patientId",
    asyncHandler(uas7ScoreController.getWeekuas7Score)
);

// Cập nhật điểm
router.put("/:id",
    validate(UpdateUas7ScoreRequest),
    asyncHandler(uas7ScoreController.updateuas7Score)
);

// Xóa điểm
router.delete("/:id",
    asyncHandler(uas7ScoreController.deleteuas7Score)
);

export default router;