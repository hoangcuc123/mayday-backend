import Joi from 'joi'
class ChangePasswordRequest {
    constructor(data) {
        this.oldPassword = data.oldPassword,
            this.newPassword = data.newPassword,
            this.confirmPassword = data.confirmPassword
    }

    static validate(data) {
        const schema = Joi.object({
            oldPassword: Joi.string().min(6).required(),
            newPassword: Joi.string().min(6).required(),
            confirmPassword: Joi.string().valid(Joi.ref('newPassword')).required()
        })
        return schema.validate(data)
    }
}
export default ChangePasswordRequest;