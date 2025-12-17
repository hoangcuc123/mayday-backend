import { Model } from 'sequelize';

export default (sequelize, DataTypes) => {
  class TemplateSection extends Model {
    static associate(models) {
      TemplateSection.belongsTo(models.Template, {
        foreignKey: 'template_id',
        as: 'template'
      });
      TemplateSection.hasMany(models.Question, {
        foreignKey: 'section_id',
        as: 'questions',
        onDelete: 'CASCADE'
      });
    }
  }

  TemplateSection.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    template_id: DataTypes.INTEGER,
    title: DataTypes.STRING,
    order: DataTypes.INTEGER,
    is_required: DataTypes.BOOLEAN,
    created_at: DataTypes.DATE,
    updated_at: DataTypes.DATE
  }, {
    sequelize,
    modelName: "TemplateSection",
    tableName: "template_sections",
    underscored: true
  });

  return TemplateSection;
};