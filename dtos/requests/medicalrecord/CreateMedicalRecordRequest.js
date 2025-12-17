import Joi from 'joi'
class CreateMedicalRecordRequest {
    constructor(data) {
        this.patient_id = data.patient_id,
            this.template_id = data.template_id,
            this.status = data.status,
            this.assigned_doctor_id = data.assigned_doctor_id
    }

    static validate(data) {
        const schema = Joi.object({
            patient_id: Joi.string().required(),
            template_id: Joi.string().required(),
            status: Joi.string().optional(),
            assigned_doctor_id: Joi.string().optional()
        })
        return schema.validate(data)
    }
}
export default CreateMedicalRecordRequest;
