import Joi from "joi";

class UpdateUas7ScoreRequest {
    constructor(data) {
        this.iss7 = data.iss7;
        this.hss7 = data.hss7;
        this.daily_score = data.daily_score;
        this.note = data.note;
    }

    static validate(data) {
        const schema = Joi.object({
            iss7: Joi.number().integer().min(0).max(21).optional(),

            hss7: Joi.number().integer().min(0).max(21).optional(),

            daily_score: Joi.number().integer().min(0).max(42).optional(),

            note: Joi.string().optional().allow(null, "")
        });

        return schema.validate(data);
    }
}

export default UpdateUas7ScoreRequest;