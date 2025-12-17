'use strict';
export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable('question_options', {
    id: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },
    question_id: {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: 'questions',
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE'
    },
    option_text: {
      type: Sequelize.STRING,
      allowNull: false
    },
    option_value: {
      type: Sequelize.STRING,
      allowNull: true
    },
    order: {
      type: Sequelize.INTEGER,
      defaultValue: 0,
      allowNull: true
    },
    has_text_input: {
      type: Sequelize.BOOLEAN,
      defaultValue: false,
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

  await queryInterface.addIndex('question_options', ['question_id']);
}

export async function down(queryInterface, Sequelize) {
  await queryInterface.dropTable('question_options');
}