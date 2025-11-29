'use strict';
const { Model } = require('sequelize');
const argon2 = require('argon2');

module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
      // define association here
    }
    validPassword(password) {
      return argon2.compare(password, this.password);
    }
  }

  User.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    username: DataTypes.STRING,
    password: {
      type: DataTypes.STRING,
      allowNull: false
    },
    fullname: DataTypes.STRING,
    role_type: DataTypes.STRING,
    citizen_id: DataTypes.STRING,
    phone: DataTypes.STRING,
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    birthday: DataTypes.DATE,
    gender: DataTypes.STRING,
    area: DataTypes.STRING,
    job: DataTypes.STRING,
    exposure_history: DataTypes.TEXT,
    is_active: DataTypes.BOOLEAN,
    external_patient_id: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'User',
    tableName: 'users',
    underscored: true,
    
    hooks: {
      beforeCreate: async (user) => {
        if (user.password) {
          user.password = await argon2.hash(user.password, { saltLength: 10 });
        }
      },
      defaultScope: {
        attributes: { exclude: ['password'] }
      }
    }
  });
  return User;
};