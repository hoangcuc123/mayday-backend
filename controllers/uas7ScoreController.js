import db from "../models/index.js";

// ====================== CREATE ======================
// [POST] /uas7-scores
export async function createuas7Score(req, res) {

    const {
        patient_id,
        medical_record_id,
        score_date,
        iss7,
        hss7
    } = req.body;

    if (!patient_id || !medical_record_id || !score_date || iss7 === undefined || hss7 === undefined) {
        return res.status(400).json({
            message: 'patient_id, medical_record_id, score_date, iss7, hss7 là bắt buộc'
        });
    }

    const exist = await db.uas7Score.findOne({
        where: {
            patient_id,
            score_date
        }
    });

    if (exist) {
        return res.status(409).json({
            message: 'Ngày này đã chấm điểm UAS7'
        });
    }

    const daily_score = iss7 + hss7;

    const score = await db.uas7Score.create({
        patient_id,
        medical_record_id,
        score_date,
        iss7,
        hss7,
        daily_score
    });

    return res.status(201).json({
        message: 'Chấm điểm UAS7 thành công',
        data: score
    });
}


// ====================== GET ALL ======================
// [GET] /uas7-scores/patient/:patientId
export async function getPatientuas7Scores(req, res) {

    const { patientId } = req.params;

    const scores = await db.uas7Score.findAll({
        where: { patient_id: patientId },
        order: [['score_date', 'DESC']]
    });

    return res.status(200).json({
        message: 'Lấy danh sách điểm UAS7 thành công',
        data: scores
    });
}


// ====================== WEEK ======================
// [GET] /uas7-scores/week/:patientId
export async function getWeekuas7Score(req, res) {

    const { patientId } = req.params;

    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);

    const scores = await db.uas7Score.findAll({
        where: {
            patient_id: patientId,
            score_date: {
                [db.Sequelize.Op.gte]: sevenDaysAgo
            }
        }
    });

    const week_score = scores.reduce((sum, s) => sum + s.daily_score, 0);

    return res.status(200).json({
        message: 'Tính điểm UAS7 tuần thành công',
        week_score,
        days_recorded: scores.length
    });
}


// ====================== UPDATE ======================
// [PUT] /uas7-scores/:id
export async function updateuas7Score(req, res) {

    const { id } = req.params;
    const { iss7, hss7 } = req.body;

    const score = await db.uas7Score.findByPk(id);

    if (!score) {
        return res.status(404).json({
            message: 'Không tìm thấy điểm UAS7'
        });
    }

    const daily_score = iss7 + hss7;

    await score.update({
        iss7,
        hss7,
        daily_score
    });

    return res.status(200).json({
        message: 'Cập nhật điểm UAS7 thành công',
        data: score
    });
}


// ====================== DELETE ======================
// [DELETE] /uas7-scores/:id
export async function deleteuas7Score(req, res) {

    const { id } = req.params;

    const score = await db.uas7Score.findByPk(id);

    if (!score) {
        return res.status(404).json({
            message: 'Không tìm thấy điểm UAS7'
        });
    }

    await score.destroy();

    return res.status(200).json({
        message: 'Xóa điểm UAS7 thành công'
    });
}