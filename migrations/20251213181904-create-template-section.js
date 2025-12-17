'use strict';
export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable('template_sections', {
    id: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },
    template_id: {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: 'templates',
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE'
    },
    title: {
      type: Sequelize.STRING,
      allowNull: false
    },
    order: {
      type: Sequelize.INTEGER,
      defaultValue: 0,
      allowNull: false
    },
    is_required: {
      type: Sequelize.BOOLEAN,
      defaultValue: false,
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

  await queryInterface.addIndex('template_sections', ['template_id']);
}

export async function down(queryInterface, Sequelize) {
  await queryInterface.dropTable('template_sections');
}