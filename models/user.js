import { Model } from 'sequelize';

export default (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
      User.hasMany(models.MedicalRecord, {
        foreignKey: 'created_by',
        as: 'created_medical_records'
      });
      User.hasMany(models.MedicalRecord, {
        foreignKey: 'patient_id',
        as: 'patient_medical_records'
      });
      User.hasMany(models.MedicalRecord, {
        foreignKey: 'assigned_doctor_id',
        as: 'assigned_medical_records'
      });
    }
  }

  User.init({
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      primaryKey: true,
      autoIncrement: true,
    },
    username: DataTypes.STRING,
    password_hash: DataTypes.STRING,
    fullname: DataTypes.STRING,
    role_type: DataTypes.ENUM("admin", "doctor", "patient"),
    citizen_id: DataTypes.STRING,
    phone: DataTypes.STRING,
    email: DataTypes.STRING,
    birthday: DataTypes.DATE,
    gender: DataTypes.ENUM("male", "female", "other"),
    created_at: DataTypes.DATE,
    updated_at: DataTypes.DATE
  }, {
    sequelize,
    modelName: "User",
    tableName: "users",
    underscored: true,
  });

  return User;
};