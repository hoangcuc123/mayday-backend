import Joi from 'joi'
class CreateQuestionRequest {
    constructor(data) {
        this.question_text = data.question_text,
            this.type_question = data.type_question,
            this.placeholder = data.placeholder,
            this.is_required = data.is_required,
            this.order = data.order,
            this.parent_question_id = data.parent_question_id,
            this.show_if_answer = data.show_if_answer,
            this.condition_rules = data.condition_rules,
            this.help_text = data.help_text
    }

    static validate(data) {
        const schema = Joi.object({
            question_text: Joi.string().required(),
            type_question: Joi.string().required().valid(
                'text',
                'number',
                'date',
                'radio',
                'checkbox'
            ),
            placeholder: Joi.string().optional(),
            is_required: Joi.boolean().optional().default(false),
            order: Joi.number().integer().required(),
            parent_question_id: Joi.number().integer().optional(),
            show_if_answer: Joi.array().optional(),
            condition_rules: Joi.object().optional(),
            help_text: Joi.string().optional(),
            options: Joi.optional().when('type_question', {
                is: Joi.string().valid('radio', 'checkbox'),
                then: Joi.array().items(
                    Joi.object({
                        option_text: Joi.string().required(),
                        option_value: Joi.string().required(),
                        order: Joi.number().integer().required(),
                        has_text_input: Joi.boolean().optional().default(false)
                    })
                ).required()
            })
        })
        return schema.validate(data)
    }
}
export default CreateQuestionRequest;
