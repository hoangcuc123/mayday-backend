import { Model } from 'sequelize';

export default (sequelize, DataTypes) => {
  class Template extends Model {
    static associate(models) {
      Template.hasMany(models.TemplateSection, {
        foreignKey: 'template_id',
        as: 'sections',
        onDelete: 'CASCADE'
      });
      Template.hasMany(models.MedicalRecord, {
        foreignKey: 'template_id',
        as: 'medical_records',
        onDelete: 'RESTRICT'
      });
    }
  }

  Template.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    code: DataTypes.STRING,
    name: DataTypes.STRING,
    description: DataTypes.TEXT,
    version: DataTypes.STRING,
    is_active: DataTypes.BOOLEAN,
    created_at: DataTypes.DATE,
    updated_at: DataTypes.DATE
  }, {
    sequelize,
    modelName: "Template",
    tableName: "templates",
    underscored: true
  });

  return Template;
};