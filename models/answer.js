import { Model } from 'sequelize';

export default (sequelize, DataTypes) => {
  class Answer extends Model {
    static associate(models) {
      Answer.belongsTo(models.Question, {
        foreignKey: 'question_id',
        as: 'question'
      });
      Answer.belongsTo(models.MedicalRecord, {
        foreignKey: 'medical_record_id',
        as: 'medical_record'
      });
    }
  }

  Answer.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    medical_record_id: DataTypes.INTEGER,
    question_id: DataTypes.INTEGER,
    answer_value: DataTypes.JSON,
    files: DataTypes.JSON,
    created_at: DataTypes.DATE,
    updated_at: DataTypes.DATE
  }, {
    sequelize,
    modelName: "Answer",
    tableName: "answers"
  });

  return Answer;
};