import { Model } from "sequelize";

export default (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
      // define association here
    }
  }

  User.init(
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      username: DataTypes.STRING,
      password_hash: DataTypes.STRING,
      fullname: DataTypes.STRING,
      role_type: DataTypes.STRING,
      citizen_id: DataTypes.STRING,
      phone: DataTypes.STRING,
      email: DataTypes.STRING,
      birthday: DataTypes.DATE,
      gender: DataTypes.STRING,
      area: DataTypes.STRING,
      job: DataTypes.STRING,
      exposure_history: DataTypes.TEXT,
      is_active: DataTypes.BOOLEAN,
      external_patient_id: DataTypes.STRING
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
