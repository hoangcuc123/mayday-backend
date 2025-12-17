'use strict';
export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable('users', {
    id: {
      type: Sequelize.INTEGER.UNSIGNED,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },
    username: {
      type: Sequelize.STRING,
      allowNull: false,
      unique: true
    },
    password_hash: {
      type: Sequelize.STRING,
      allowNull: false
    },
    fullname: {
      type: Sequelize.STRING,
      allowNull: false
    },
    role_type: {
      type: Sequelize.ENUM('admin', 'doctor', 'patient'),
      allowNull: false
    },
    citizen_id: {
      type: Sequelize.STRING,
      unique: true,
      allowNull: true
    },
    phone: {
      type: Sequelize.STRING,
      unique: true,
      allowNull: true
    },
    email: {
      type: Sequelize.STRING,
      unique: true,
      allowNull: true
    },
    birthday: {
      type: Sequelize.DATEONLY,
      allowNull: true
    },
    gender: {
      type: Sequelize.ENUM('male', 'female', 'other'),
      allowNull: true
    },
    created_at: {
      allowNull: false,
      type: Sequelize.DATE,
    },
    updated_at: {
      allowNull: false,
      type: Sequelize.DATE,
    }
  });


  await queryInterface.addIndex('users', ['username'], { unique: true });
  await queryInterface.addIndex('users', ['email'], { unique: true });
  await queryInterface.addIndex('users', ['role_type']);
}

export async function down(queryInterface, Sequelize) {
  await queryInterface.dropTable('users');
}