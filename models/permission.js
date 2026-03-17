import { Model } from "sequelize";

export default (sequelize, DataTypes) => {
    class Permission extends Model {
        static associate(models) {

            Permission.belongsToMany(models.Role, {
                through: "role_permissions",
                foreignKey: "permission_id"
            });

        }
    }

    Permission.init({
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        code: DataTypes.STRING,
        description: DataTypes.STRING
    }, {
        sequelize,
        modelName: "Permission",
        tableName: "permissions",
        underscored: true
    });

    return Permission;
};