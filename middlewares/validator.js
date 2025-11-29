export function isValidEmail(email) {
    return typeof email === 'string'
}
export function isStrongPassword(password) {
    return typeof password === 'string' && password.length >= 6
}