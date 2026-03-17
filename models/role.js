import { Model } from "sequelize";

export default (sequelize, DataTypes) => {
    class Role extends Model {
        static associate(models) {

            Role.hasMany(models.User, {
                foreignKey: "role_id",
                as: "users"
            });

            Role.belongsToMany(models.Permission, {
                through: "role_permissions",
                foreignKey: "role_id",
                as: "permissions"
            });
        }
    }

    Role.init({
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        name: DataTypes.STRING,
        description: DataTypes.STRING
    }, {
        sequelize,
        modelName: "Role",
        tableName: "roles",
        underscored: true
    });

    return Role;
};