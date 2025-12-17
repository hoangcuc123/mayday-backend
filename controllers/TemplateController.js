import db from "../models/index.js";

// [POST] /templates
export async function createTemplate(req, res) {
    const { name, code, description, version, sections } = req.body;

    // Kiểm tra xem code đã tồn tại chưa
    const existingTemplate = await db.Template.findOne({
        where: { code }
    })
    if (existingTemplate) {
        return res.status(409).json({
            message: 'Template code đã tồn tại'
        })
    }

    // Kiểm tra quyền tạo template
    if (req.user.role_type === 'patient' || req.user.role_type === 'doctor') {
        return res.status(400).json({
            message: 'Bạn không có quyền tạo template'
        })
    };

    // Tạo transaction để rollback nếu gặp lỗi
    const transaction = await db.sequelize.transaction();
    try {
        // 1. Tạo Template
        const template = await db.Template.create({
            name,
            code,
            description,
            version: version || '1.0',
            is_active: true
        }, { transaction });

        // 2. Tạo Sections, đi qua vòng lặp sẽ nhận được thông tin bên trong từng section
        for (const sectionData of sections) {
            const section = await db.TemplateSection.create({
                template_id: template.id,
                title: sectionData.title,
                order: sectionData.order,
                is_required: sectionData.is_required || false
            }, { transaction });

            // 3. Tạo Questions cho mỗi Section
            for (const questionData of sectionData.questions) {
                const question = await db.Question.create({
                    section_id: section.id,
                    question_text: questionData.question_text,
                    type_question: questionData.type_question,
                    placeholder: questionData.placeholder,
                    order: questionData.order,
                    is_required: questionData.is_required || false,
                    parent_question_id: questionData.parent_question_id || null,
                    show_if_answer: questionData.show_if_answer || null,
                    condition_rules: questionData.condition_rules || null,
                    help_text: questionData.help_text || null
                }, { transaction })

                // 4. Tạo options cho câu hỏi lựa chọn (chọn 1 hoặc chọn nhiều)
                if (questionData.type_question === 'radio' || questionData.type_question === 'checkbox') {
                    for (const optionData of questionData.options) {
                        const option = await db.QuestionOption.create({
                            question_id: question.id,
                            option_text: optionData.option_text,
                            option_value: optionData.option_value,
                            order: optionData.order,
                            has_text_input: optionData.has_text_input || false
                        }, { transaction })
                    }
                }
            }
        }

        await transaction.commit(); // Xác nhận và ghi thay đổi vào database 

        // Load lại template với đầy đủ thông tin
        const createdTemplate = await db.Template.findByPk(id, {
            include: [
                {
                    model: db.TemplateSection,
                    as: 'sections',
                    order: [['order', 'ASC']],
                    include: [
                        {
                            model: db.Question,
                            as: 'questions',
                            order: [['order', 'ASC']],
                            include: [
                                {
                                    model: db.QuestionOption,
                                    as: 'options',
                                    order: [['order', 'ASC']]
                                }
                            ]
                        }
                    ]
                }
            ]
        })

        return res.status(201).json({
            message: 'Tạo template thành công',
            data: createdTemplate
        })
    } catch (error) {
        await transaction.rollback()
        res.status(500).json({
            message: 'Tạo template thất bại',
            error: error.message
        })
    }
}

// [GET] /templates/all
export async function getTemplates(req, res) {
    const { page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;
    const [templates, totalTemplates] = [
        db.Template.findAll({
            limit: limit,
            offset: offset,
            order: [['order', 'ASC'], ['created_at', 'DESC']],
            include: [
                {
                    model: db.TemplateSection,
                    as: 'sections',
                    attributes: ['id', 'title', 'order'],
                    order: [['order', 'ASC']]
                }
            ]
        }),
        db.Template.count()
    ];
    return res.status(200).json({
        message: 'Lấy danh sách template thành công',
        data: templates,
        currentPage: parseInt(page, 10),
        totalPages: Math.ceil(totalTemplates / limit),
        totalTemplates
    });
}

// [GET] /templates/:id
export async function getTemplateById(req, res) {
    const { id } = req.params;
    const template = await db.Template.findByPk(id, {
        include: [
            {
                model: db.TemplateSection,
                as: 'sections',
                order: [['order', 'ASC']],
                include: [
                    {
                        model: db.Question,
                        as: 'questions',
                        order: [['order', 'ASC']],
                        include: [
                            {
                                model: db.QuestionOption,
                                as: 'options',
                                order: [['order', 'ASC']]
                            }
                        ]
                    }
                ]
            }
        ]
    });

    if (!template) {
        return res.status(404).json({
            message: 'Không tìm thấy template'
        })
    }
    // Kiểm tra quyền xem template
    if (req.user.role_type === 'patient' || req.user.role_type === 'doctor') {
        return res.status(400).json({
            message: 'Bạn không có quyền xem template'
        })
    };

    return res.status(200).json({
        message: 'Lấy chi tiết template thành công',
        data: template
    })
}

// [PUT] /templates/:id
export async function updateTemplate(req, res) {
    const { id } = req.params;
    const { name, description, version } = req.body;
    const template = await db.Template.findByPk(id);
    if (!template) {
        return res.status(404).json({
            message: 'Không tìm thấy template',
        })
    }
    if (req.user.role_type === 'patient' && req.user.role_type === 'doctor') {
        return res.status(400).json({
            message: 'Bạn không có quyền sửa template'
        })
    }
    const updateData = {};
    if (name !== undefined) updateData.name = name;
    if (description !== undefined) updateData.description = description;
    if (version !== undefined) updateData.version = version;
    await template.update(updateData);

    return res.status(200).json({
        message: 'Cập nhật template thành công',
        data: template
    })
}

// [DELETE] /templates/:id
export async function deleteTemplate(req, res) {
    const { id } = req.params;
    const template = await db.Template.findByPk(id);
    if (!template) {
        return res.status(404).json({
            message: 'Không tìm thấy template'
        })
    }

    // Kiểm tra có bệnh án nào đang dùng template này không
    const recordCount = await db.MedicalRecord.count({
        where: { template_id: id }
    })
    if (recordCount > 0) {
        return res.status(400).json({
            message: 'Không thể xóa template vì có bệnh án đang sử dụng'
        })
    }
    // Chỉ có admin được xóa template
    if (req.user.role_type === 'patient' && req.user.role_type === 'doctor') {
        return res.status(400).json({
            message: 'Bạn không có quyền xóa template'
        })
    }

    const deleted = await db.Template.destroy({
        where: { id }
    })
    if (deleted) {
        return res.status(200).json({
            message: 'Xóa template thành công'
        })
    }
}

// Thêm section vào template
// [POST] /sections
export async function createSection(req, res) {
    const { template_id } = req.params
    const { title, order, is_required } = req.body;
    const template = await db.Template.findByPk(id);
    if (!template) {
        return res.status(404).json({
            message: 'Không tìm thấy template'
        })
    }
    const section = await db.TemplateSection.create(req.body);
    return res.status(201).json({
        message: 'Tạo section thành công',
        data: section
    })
}

// [PUT] /sections/:id
export async function updateSection(req, res) {
    const { id } = req.params;
    const { title, order, is_required } = req.body;
    const updateData = await db.TemplateSection.update(req.body, {
        where: { id }
    });
    return res.status(200).json({
        message: 'Sửa section thành công',
        data: updateData
    });
}

// [DELETE] /sections/:id
export async function deleteSection(req, res) {
    const { id } = req.params;
    const deleted = await db.TemplateSection.destroy({
        where: { id }
    })
    if (deleted) {
        return res.status(200).json({
            message: 'Xóa section thành công'
        })
    }
}

// Thêm question vào section
// [POST] /questions
export async function createQuestion(req, res) {
    const { section_id } = req.params;
    const {
        question_text,
        type_question,
        placeholder,
        is_required,
        order,
        parent_question_id,
        show_if_answer,
        condition_rules,
        help_text,
        options // Cho radio/checkbox
    } = req.body;
    const section = await db.TemplateSection.findByPk(id);
    if (!section) {
        return res.status(404).json({
            message: 'Không tìm thấy section'
        })
    }

    // Thêm transaction để rollback lỗi
    const transaction = await db.sequelize.transaction();
    try {
        const question = await db.Question.create({
            section_id,
            question_text,
            type_question,
            placeholder,
            is_required: is_required || false,
            order,
            parent_question_id: parent_question_id || null,
            show_if_answer: show_if_answer || null,
            condition_rules: condition_rules || null,
            help_text: help_text || null
        }, { transaction });

        // Thêm options nếu có
        if (type_question === 'radio' || type_question === 'checkbox') {
            for (const optionData of options) {
                await db.QuestionOption.create({
                    question_id,
                    option_text: optionData.option_text,
                    option_value: optionData.option_value,
                    order: optionData.order,
                    has_text_input: optionData.has_text_input || false
                }, { transaction })
            }
        };
        await transaction.commit();
        // Load lại question có thêm options
        const createQuestion = await db.Question.findByPk(id, {
            include: [
                {
                    model: db.QuestionOption,
                    as: 'options',
                    order: [['order', 'ASC']]
                }
            ]
        });
        return res.status(201).json({
            message: 'Tạo option thành công',
            data: createQuestion
        });

    } catch (error) {
        await transaction.rollback()
        res.status(500).json({
            message: 'Tạo option thất bại',
            error: error.message
        })
    }
}

// [PUT] /questions/:id
export async function updateQuestion(req, res) {
    const { id } = req.params;
    const {
        question_text,
        placeholder,
        is_required,
        order,
        condition_rules,
        help_text
    } = req.body;
    const question = await db.Question.findByPk(id);
    if (!question) {
        return res.status(404).json({
            message: 'Không tìm thấy question'
        })
    }
    const updateData = {};
    if (question_text !== undefined) updateData.question_text = question_text;
    if (placeholder !== undefined) updateData.placeholder = placeholder;
    if (is_required !== undefined) updateData.is_required = is_required;
    if (order !== undefined) updateData.order = order;
    if (condition_rules !== undefined) updateData.condition_rules = condition_rules;
    if (help_text !== undefined) updateData.help_text = help_text;

    await question.update(updateData);
    return res.status(200).json({
        message: 'Sửa question thành công'
    });
}

// [DELETE] /questions/:id
export async function deleteQuestion(req, res) {
    const { id } = req.params;
    const question = await db.Question.findByPk(id);
    if (!question) {
        return res.status(404).json({
            message: 'Không tìm thấy question'
        })
    }
    const deleted = await db.Question.destroy({
        where: { id }
    })
    if (deleted) {
        return res.status(200).json({
            message: 'Xóa question thành công'
        })
    }
}