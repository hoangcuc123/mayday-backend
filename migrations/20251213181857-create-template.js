'use strict';
export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable('templates', {
    id: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },
    code: {
      type: Sequelize.STRING,
      allowNull: false,
      unique: true
    },
    name: {
      type: Sequelize.STRING,
      allowNull: false
    },
    description: {
      type: Sequelize.TEXT,
      allowNull: true
    },
    version: {
      type: Sequelize.STRING,
      defaultValue: '1.0',
      allowNull: false
    },
    is_active: {
      type: Sequelize.BOOLEAN,
      defaultValue: true,
      allowNull: false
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

  await queryInterface.addIndex('templates', ['code'], { unique: true });
  await queryInterface.addIndex('templates', ['is_active']);
}

export async function down(queryInterface, Sequelize) {
  await queryInterface.dropTable('templates');
}