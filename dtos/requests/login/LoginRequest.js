import Joi from 'joi'
class LoginRequest {
    constructor(data) {
        this.email = data.email,
            this.password = data.password
    }

    static validate(data) {
        const schema = Joi.object({
            email: Joi.string().email().required(),
            password: Joi.string().min(6).required()
        })
        return schema.validate(data)
    }
}
export default LoginRequest;