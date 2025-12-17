import Joi from 'joi'
class CreateSectionRequest {
    constructor(data) {
        this.title = data.title,
            this.order = data.order,
            this.is_required = data.is_required
    }

    static validate(data) {
        const schema = Joi.object({
            title: Joi.string().required(),
            order: Joi.number().integer().required(),
            is_required: Joi.boolean().optional().default(false)
        })
        return schema.validate(data)
    }
}
export default CreateSectionRequest;
