import Joi from "joi"
class RegisterRequest {
    constructor(data) {
        this.email = data.email,
            this.password = data.password,
            this.fullname = data.fullname,
            this.phone = data.phone,
            this.role_type = data.role_type,
            this.username = data.username,
            this.birthday = data.birthday
    }

    static validate(data) {

        const schema = Joi.object({
            username: Joi.string().optional(),
            email: Joi.string().email().required(),
            password: Joi.string().min(6).required(),
            fullname: Joi.string().required(),
            role_type: Joi.string().valid('patient', 'doctor', 'admin').optional(),
            phone: Joi.string().optional()
        })
        return schema.validate(data)
    }
}
export default RegisterRequest;