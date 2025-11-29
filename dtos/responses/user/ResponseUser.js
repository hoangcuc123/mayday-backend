class ResponseUser {
    constructor(user) {
        this.is = user.id,
            this.fullname = user.fullname,
            this.email = user.email,
            this.role = user.role,
            this.avatar = user.avatar,
            this.phone = user.phone
    }
}
export default ResponseUser;