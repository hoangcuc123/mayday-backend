import Joi from 'joi'
class GetTemplateRequest {
    constructor(data) {
        this.is_active = data.is_active
    }

    static validate(data) {
        const schema = Joi.object({
            is_active: Joi.string().valid('true', 'false').optional()
        })
        return schema.validate(data)
    }
}
export default GetTemplateRequest;
