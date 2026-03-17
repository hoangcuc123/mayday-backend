import Joi from "joi";

class CreateUas7ScoreRequest {
    constructor(data) {
        this.patient_id = data.patient_id;
        this.medical_record_id = data.medical_record_id;
        this.score_date = data.score_date;
        this.iss7 = data.iss7;
        this.hss7 = data.hss7;
        this.daily_score = data.daily_score;
        this.note = data.note;
    }

    static validate(data) {
        const schema = Joi.object({
            patient_id: Joi.number().integer().required(),

            medical_record_id: Joi.number().integer().required(),

            score_date: Joi.date().required(),

            iss7: Joi.number().integer().min(0).max(21).required(),

            hss7: Joi.number().integer().min(0).max(21).required(),

            daily_score: Joi.number().integer().min(0).max(42).required(),

            note: Joi.string().optional().allow(null, "")
        });

        return schema.validate(data);
    }
}

export default CreateUas7ScoreRequest;