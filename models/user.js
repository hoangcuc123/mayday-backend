import { Model } from "sequelize";

export default (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {

      // Medical record
      User.hasMany(models.MedicalRecord, {
        foreignKey: "created_by",
        as: "created_medical_records",
      });

      User.hasMany(models.MedicalRecord, {
        foreignKey: "patient_id",
        as: "patient_medical_records",
      });

      User.hasMany(models.MedicalRecord, {
        foreignKey: "assigned_doctor_id",
        as: "assigned_medical_records",
      });

      // 1 user = 1 role
      User.belongsTo(models.Role, {
        foreignKey: "role_id",
        as: "role"
      });

    }
  }

  User.init(
    {
      id: {
        type: DataTypes.INTEGER.UNSIGNED,
        primaryKey: true,
        autoIncrement: true,
      },

      username: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      password_hash: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      fullname: DataTypes.STRING,

      citizen_id: DataTypes.STRING,

      phone: DataTypes.STRING,

      email: DataTypes.STRING,

      birthday: DataTypes.DATE,

      gender: DataTypes.ENUM("male", "female", "other"),

      role_id: DataTypes.INTEGER,

      department_id: DataTypes.INTEGER,

      created_at: DataTypes.DATE,
      updated_at: DataTypes.DATE,
    },
    {
      sequelize,
      modelName: "User",
      tableName: "users",
      underscored: true,
    }
  );

  return User;
};