import { Model } from 'sequelize';

export default (sequelize, DataTypes) => {
  class QuestionOption extends Model {
    static associate(models) {
      QuestionOption.belongsTo(models.Question, {
        foreignKey: 'question_id',
        as: 'question'
      });
    }
  }

  QuestionOption.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    question_id: DataTypes.INTEGER,
    option_text: DataTypes.STRING,
    option_value: DataTypes.STRING,
    order: DataTypes.INTEGER,
    has_text_input: DataTypes.BOOLEAN,
    created_at: DataTypes.DATE,
    updated_at: DataTypes.DATE
  }, {
    sequelize,
    modelName: "QuestionOption",
    tableName: "question_options",
    underscored: true
  });

  return QuestionOption;
};