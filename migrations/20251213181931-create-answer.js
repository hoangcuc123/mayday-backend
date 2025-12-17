'use strict';
export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable('answers', {
    id: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },
    medical_record_id: {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: 'medical_records',
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE'
    },
    question_id: {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: 'questions',
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'RESTRICT'
    },
    answer_value: {
      type: Sequelize.JSON,
      allowNull: true
    },
    files: {
      type: Sequelize.JSON,
      allowNull: true
    },
    created_at: {
      allowNull: false,
      type: Sequelize.DATE
    },
    updated_at: {
      allowNull: false,
      type: Sequelize.DATE
    }
  });

  await queryInterface.addIndex('answers', ['medical_record_id']);
  await queryInterface.addIndex('answers', ['question_id']);
  await queryInterface.addIndex('answers', ['medical_record_id', 'question_id'], { unique: true });
}

export async function down(queryInterface, Sequelize) {
  await queryInterface.dropTable('answers');
}