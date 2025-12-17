import Joi from 'joi'

class UpdateSectionRequest {
    constructor(data) {
        this.title = data.title;
        this.order = data.order;
        this.is_required = data.is_required;
    }

    static validate(data) {
        const schema = Joi.object({
            title: Joi.string().optional(),
            order: Joi.number().integer().optional(),
            is_required: Joi.boolean().optional()
        })
        return schema.validate(data)
    }
}

export default UpdateSectionRequest;