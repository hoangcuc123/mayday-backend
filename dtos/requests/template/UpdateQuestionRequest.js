import Joi from 'joi'
class UpdateQuestionRequest {
    constructor(data) {
        this.question_text = data.question_text,
            this.type_question = data.type_question,
            this.placeholder = data.placeholder,
            this.order = data.order,
            this.is_required = data.is_required,
            this.help_text = data.help_text
    }

    static validate(data) {
        const schema = Joi.object({
            question_text: Joi.string().optional(),
            type_question: Joi.string().optional(),
            placeholder: Joi.string().optional(),
            order: Joi.number().integer().optional(),
            is_required: Joi.boolean().optional().default(false),
            help_text: Joi.string().optional()
        })
        return schema.validate(data)
    }
}
export default UpdateQuestionRequest;
