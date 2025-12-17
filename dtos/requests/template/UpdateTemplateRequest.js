import Joi from 'joi'
class UpdateTemplateRequest {
    constructor(data) {
        this.name = data.name;
        this.description = data.description;
        this.version = data.version,
            this.is_active = data.is_active,
            this.order = data.order
    }

    static validate(data) {
        const schema = Joi.object({
            name: Joi.string().optional(),
            description: Joi.string().optional(),
            version: Joi.string().optional(),
            is_active: Joi.boolean().optional(),
            order: Joi.number().integer().optional()
        })
        return schema.validate(data)
    }
}
export default UpdateTemplateRequest;
