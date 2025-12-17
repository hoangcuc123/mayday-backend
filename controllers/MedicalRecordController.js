import db from "../models/index.js";

// [POST] /medical record
export async function createMedicalRecord(req, res) {
    const { patient_id, template_id, status, assigned_doctor_id } = req.body;

    // Kiểm tra xem bệnh nhân có tồn tại không
    const patient = await db.User.findByPk(patient_id);
    if (!patient) {
        return res.status(404).json({
            message: 'Bệnh nhân không tồn tại'
        })
    };

    // Kiểm tra bác sĩ phụ trách (nếu có)
    if (assigned_doctor_id) {
        const doctor = await db.User.findOne({
            where: {
                id: assigned_doctor_id,
                role_type: 'doctor'
            }
        });
        if (!doctor) {
            return res.status(404).json({
                message: 'Không tìm thấy bác sĩ phụ trách'
            })
        }
    };

    const medicalRecord = await db.MedicalRecord.create({
        patient_id,
        template_id,
        status,
        assigned_doctor_id,
        created_at,
        updated_at
    });
    // Load thông tin liên quan
    const recordWithDetails = await db.MedicalRecord.findByPk(medicalRecord.id, {
        include: [
            {
                model: db.User,
                as: 'patient',
                attributes: ['id', 'fullname', 'email', 'phone']
            },
            {
                model: db.User,
                as: 'creator',
                attributes: ['id', 'fullname', 'email']
            },
            {
                model: db.User,
                as: 'assigned_doctor',
                attributes: ['id', 'fullname', 'email']
            }
        ]
    });
    return res.status(201).json({
        message: 'Tạo bệnh án thành công',
        data: recordWithDetails
    })
}

// [GET] /medical-records/all
export async function getMedicalRecords(req, res) {
    const {
        page = 1,
        limit = 10,
        status,
        patient_id,
        assigned_doctor_id
    } = req.query;

    const where = {};
    if (status) where.status = status; // Nếu người dùng có truyền status → thêm điều kiện tìm theo status
    if (patient_id) where.patient_id = patient_id;
    if (assigned_doctor_id) where.assigned_doctor_id = assigned_doctor_id;

    // Nếu user là bệnh nhân thì chỉ xem bệnh án của mình
    if (req.user.role_type === 'patient') {
        where.patient_id = req.user.id
    };

    // Nếu user là bác sĩ thì xem được bệnh án mình phụ trách
    if (req.user.role_type === 'doctor') {
        where.assigned_doctor_id = req.user.id
    };

    const offset = (page - 1) * limit;
    const [medicalRecords, totalMedicalRecords] = [
        db.MedicalRecord.findAll({
            where: where,
            limit: limit,
            offset: offset,
            include: [
                {
                    model: db.User,
                    as: 'patient',
                    attributes: ['id', 'fullname', 'email', 'phone']
                },
                {
                    model: db.User,
                    as: 'creator',
                    attributes: ['id', 'fullname', 'email']
                },
                {
                    model: db.User,
                    as: 'assigned_doctor',
                    attributes: ['id', 'fullname', 'email']
                }
            ],
            order: [['created_at', 'DESC']]
        }),
        db.MedicalRecord.count({
            where: where
        })
    ];
    return res.status(200).json({
        message: 'Lấy danh sách bệnh án thành công',
        data: medicalRecords,
        currentPage: parseInt(page, 10),
        totalPages: Math.ceil(totalMedicalRecords / limit),
        totalMedicalRecords
    })
}

// [GET] /medical-records/:id
export async function getMedicalRecordById(req, res) {
    const { id } = req.params;
    const medicalRecord = await db.MedicalRecord.findByPk(id, {
        include: [
            {
                model: db.User,
                as: 'patient',
                attributes: ['id', 'fullname', 'email', 'phone', 'birthday', 'gender']
            },
            {
                model: db.User,
                as: 'creator',
                attributes: ['id', 'fullname', 'email']
            },
            {
                model: db.User,
                as: 'assigned_doctor',
                attributes: ['id', 'fullname', 'email']
            }
        ]
    });
    if (!medicalRecord) {
        return res.status(404).json({
            message: 'Không tìm thấy bệnh án'
        })
    }

    // Kiểm tra quyền truy cập
    if (req.user.role_type === 'patient' && medicalRecord.patient_id !== req.user.id) {
        return res.status(400).json({
            message: 'Bạn không có quyền xem bệnh án này'
        })
    };
    if (req.user.role_type === 'doctor' && medicalRecord.assigned_doctor_id !== req.user.id) {
        return res.status(400).json({
            message: 'Bạn không có quyền xem bệnh án này'
        })
    }
    return res.status(200).json({
        message: 'Lấy thông tin chi tiết bệnh án thành công',
        data: medicalRecord
    })
}

// [PUT] /medical-records/ :id
export async function updateMedicalRecord(req, res) {
    const { id } = req.params;
    const { status, assigned_doctor_id } = req.body;
    const medicalRecord = await db.MedicalRecord.findByPk(id);
    if (!medicalRecord) {
        return res.status(404).json({
            message: 'Không tìm thấy bệnh án'
        })
    };
    // Chỉ có bác sĩ phụ trách hoặc admin mới được sửa
    if (req.user.role_type !== 'doctor' && medicalRecord.assigned_doctor_id !== req.user.id) {
        return res.status(400).json({
            message: 'Bạn không có quyền sửa bệnh án này'
        })
    };
    if (req.user.role_type !== 'admin' && medicalRecord.created_by !== req.user.id) {
        return res.status(400).json({
            message: 'Bạn không có quyền sửa bệnh án này'
        })
    };
    const updateData = {};
    if (status !== undefined) {
        updateData.status = status
        if (status === 'completed') {
            updateData.completed_at = new Date()
        }
    };
    if (assigned_doctor_id !== undefined) {
        updateData.assigned_doctor_id = assigned_doctor_id
    };
    await medicalRecord.update(updateData);

    // Load lại với thông tin chi tiết
    const updateMedicalRecord = await db.MedicalRecord.findByPk(id, {
        include: [
            {
                model: db.User,
                as: 'patient',
                attributes: ['id', 'fullname', 'email', 'phone']
            },
            {
                model: db.User,
                as: 'creator',
                attributes: ['id', 'fullname', 'email']
            },
            {
                model: db.User,
                as: 'assigned_doctor',
                attributes: ['id', 'fullname', 'email']
            }
        ]
    });

    return res.status(200).json({
        message: 'Cập nhật bệnh án thành công',
        data: updateMedicalRecord
    })
}

// [DELETE] /medical-records/ :id
export async function deleteMedicalRecord(req, res) {
    const { id } = req.params;
    const medicalRecord = await db.MedicalRecord.destroy({
        where: { id }
    });
    if (!medicalRecord) {
        return res.status(404).json({
            message: 'Không tìm thấy bệnh án'
        })
    }

    // Chỉ admin mới được xóa bệnh án
    if (req.user.role_type !== 'admin') {
        return res.status(400).json({
            message: 'Bạn không có quyền xóa bệnh án'
        })
    }
    await medicalRecord.destroy();

    return res.status(200).json({
        message: 'Xóa bệnh án thành công'
    })
}