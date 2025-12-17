'use strict';
export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable('questions', {
    id: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },
    section_id: {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: 'template_sections',
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE'
    },
    parent_question_id: {
      type: Sequelize.INTEGER,
      allowNull: true,
      references: {
        model: 'questions',
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE'
    },
    question_text: {
      type: Sequelize.TEXT,
      allowNull: false
    },
    type_question: {
      type: Sequelize.ENUM('text', 'number', 'date', 'radio', 'checkbox'),
      allowNull: false
    },
    placeholder: {
      type: Sequelize.STRING,
      allowNull: true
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
    show_if_answer: {
      type: Sequelize.JSON,
      allowNull: true
    },
    condition_rules: {
      type: Sequelize.JSON,
      allowNull: true
    },
    help_text: {
      type: Sequelize.TEXT,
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

  await queryInterface.addIndex('questions', ['section_id']);
  await queryInterface.addIndex('questions', ['parent_question_id']);
}

export async function down(queryInterface, Sequelize) {
  await queryInterface.dropTable('questions');
}