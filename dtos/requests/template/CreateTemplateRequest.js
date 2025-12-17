import Joi from 'joi';

class CreateTemplateRequest {
    constructor(data) {
        this.code = data.code;
        this.name = data.name;
        this.description = data.description;
        this.version = data.version;
        this.sections = data.sections;
    }

    static validate(data) {
        const schema = Joi.object({
            name: Joi.string().required(),
            code: Joi.string().required(),
            description: Joi.string().optional(),
            version: Joi.string().optional().default('1.0'),

            sections: Joi.array().items(
                Joi.object({
                    title: Joi.string().required(),
                    order: Joi.number().integer().required(),
                    is_required: Joi.boolean().optional().default(false),

                    questions: Joi.array().items(
                        Joi.object({
                            question_text: Joi.string().required(),

                            type_question: Joi.string()
                                .valid('text', 'number', 'date', 'radio', 'checkbox')
                                .required(),

                            placeholder: Joi.string().optional(),
                            is_required: Joi.boolean().optional().default(false),
                            order: Joi.number().integer().required(),

                            parent_question_id: Joi.number().integer().optional(),
                            show_if_answer: Joi.array().optional(),
                            condition_rules: Joi.object().optional(),
                            help_text: Joi.string().optional(),

                            options: Joi.when('type_question', {
                                is: Joi.string().valid('radio', 'checkbox'),
                                then: Joi.array().items(
                                    Joi.object({
                                        option_text: Joi.string().required(),
                                        option_value: Joi.string().required(),
                                        order: Joi.number().integer().required(),
                                        has_text_input: Joi.boolean().optional().default(false)
                                    })
                                ).min(1).required(),
                                otherwise: Joi.forbidden()
                            })
                        })
                    ).min(1).required()
                })
            ).min(1).required()
        });

        return schema.validate(data, {
            abortEarly: false
        });
    }
}

export default CreateTemplateRequest;
