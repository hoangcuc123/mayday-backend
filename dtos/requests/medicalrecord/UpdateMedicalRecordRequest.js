import Joi from 'joi'
class UpdateMedicalRecordRequest {
    constructor(data) {
        this.status = data.status,
            this.assigned_doctor_id = data.assigned_doctor_id
    }
    // update để validate optional hết, không bắt buộc phải nhập
    static validate(data) {
        const schema = Joi.object({
            status: Joi.string().optional(),
            assigned_doctor_id: Joi.string().optional()
        })
        return schema.validate(data)
    }
}
export default UpdateMedicalRecordRequest;
