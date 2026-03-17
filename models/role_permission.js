import { Model } from "sequelize";

export default (sequelize, DataTypes) => {
    class RolePermission extends Model {
        static associate(models) {
            RolePermission.belongsTo(models.Role, {
                foreignKey: "role_id",
                as: "role"
            });
            RolePermission.belongsTo(models.Permission, {
                foreignKey: "permission_id",
                as: "permission"
            });
        }
    }

    RolePermission.init(
        {
            id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true
            },

            role_id: {
                type: DataTypes.INTEGER,
                allowNull: false
            },

            permission_id: {
                type: DataTypes.INTEGER,
                allowNull: false
            },

            created_at: DataTypes.DATE,
            updated_at: DataTypes.DATE
        },
        {
            sequelize,
            modelName: "RolePermission",
            tableName: "role_permissions",
            underscored: true
        }
    );

    return RolePermission;
};