import { Model } from 'sequelize';
export default (sequelize, DataTypes) => {
  class Question extends Model {
    static associate(models) {
      Question.belongsTo(models.TemplateSection, {
        foreignKey: 'section_id',
        as: 'section'
      });

      Question.belongsTo(models.Question, {
        foreignKey: 'parent_question_id',
        as: 'parent_question'
      });

      Question.hasMany(models.Question, {
        foreignKey: 'parent_question_id',
        as: 'child_question',
        onDelete: 'CASCADE'
      });

      Question.hasMany(models.QuestionOption, {
        foreignKey: 'question_id',
        as: 'options',
        onDelete: 'CASCADE'
      });

      Question.hasMany(models.Answer, {
        foreignKey: 'question_id',
        as: 'answers',
        onDelete: 'RESTRICT'
      });
    }
  }

  Question.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    section_id: DataTypes.INTEGER,
    parent_question_id: DataTypes.INTEGER,
    question_text: DataTypes.TEXT,
    type_question: DataTypes.ENUM(
      'text',
      'number',
      'date',
      'radio',
      'checkbox'
    ),
    placeholder: DataTypes.STRING,
    order: DataTypes.INTEGER,
    is_required: DataTypes.BOOLEAN,
    show_if_answer: DataTypes.JSON,
    condition_rules: DataTypes.JSON,
    help_text: DataTypes.TEXT,
    created_at: DataTypes.DATE,
    updated_at: DataTypes.DATE
  }, {
    sequelize,
    modelName: "Question",
    tableName: "questions",
    underscored: true
  });

  return Question;
};