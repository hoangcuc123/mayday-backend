import Joi from "joi";

class GetPatientUas7Request {
    constructor(params) {
        this.patientId = params.patientId;
    }

    static validate(params) {
        const schema = Joi.object({
            patientId: Joi.number().integer().required()
        });

        return schema.validate(params);
    }
}

export default GetPatientUas7Request;