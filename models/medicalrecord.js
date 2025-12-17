import { Model } from 'sequelize';
export default (sequelize, DataTypes) => {
  class MedicalRecord extends Model {
    static associate(models) {
      MedicalRecord.belongsTo(models.User, {
        foreignKey: 'patient_id',
        as: 'patient'
      });

      MedicalRecord.belongsTo(models.User, {
        foreignKey: 'created_by',
        as: 'creator'
      });

      MedicalRecord.belongsTo(models.User, {
        foreignKey: 'assigned_doctor_id',
        as: 'assigned_doctor'
      });

      MedicalRecord.belongsTo(models.Template, {
        foreignKey: 'template_id',
        as: 'template'
      });

      MedicalRecord.hasMany(models.Answer, {
        foreignKey: 'medical_record_id',
        as: 'answers',
        onDelete: 'CASCADE'
      });
    }
  }

  MedicalRecord.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    patient_id: DataTypes.INTEGER,
    template_id: DataTypes.INTEGER,
    status: DataTypes.ENUM('pending', 'in_progress', 'completed', 'cancelled'),
    created_by: DataTypes.INTEGER,
    assigned_doctor_id: DataTypes.INTEGER,
    instructions: DataTypes.TEXT,
    completed_at: DataTypes.DATE,
    created_at: DataTypes.DATE,
    updated_at: DataTypes.DATE
  }, {
    sequelize,
    modelName: "MedicalRecord",
    tableName: "medical_records"
  });

  return MedicalRecord;
};