class ResponseUser {
    constructor(user) {
        this.id = user.id;
        this.email = user.email;
        this.fullname = user.fullname;
        this.phone = user.phone;
        this.role_type = user.role_type;
        this.citizen_id = user.citizen_id;
        this.birthday = user.birthday;
        this.gender = user.gender;
        this.area = user.area;
        this.job = user.job;
        this.is_active = user.is_active;
        this.created_at = user.created_at;
        this.updated_at = user.updated_at;
    }
}
export default ResponseUser;