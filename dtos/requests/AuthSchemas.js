import Joi from 'joi';

export const RegisterSchema = Joi.object({
    email: Joi.string().email().required().messages({
        'string.email': 'Email phải đúng định dạng.',
        'any.required': 'Email là bắt buộc.'
    }),
    password: Joi.string().min(6).required().messages({
        'string.min': 'Mật khẩu phải có ít nhất 6 ký tự.',
        'any.required': 'Mật khẩu là bắt buộc.'
    }),
    fullname: Joi.string().min(3).required().messages({
        'string.min': 'Tên phải có ít nhất 3 ký tự.',
        'any.required': 'Tên là bắt buộc.'
    }),
    phone: Joi.string().optional()
});

export const LoginSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
});