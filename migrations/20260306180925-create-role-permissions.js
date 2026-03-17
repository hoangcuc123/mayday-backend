'use strict';
export async function up(queryInterface, Sequelize) {
    await queryInterface.createTable("role_permissions", {

        role_id: {
            type: Sequelize.INTEGER,
            references: {
                model: "roles",
                key: "id"
            }
        },

        permission_id: {
            type: Sequelize.INTEGER,
            references: {
                model: "permissions",
                key: "id"
            }
        }

    });
}

export async function down(queryInterface) {
    await queryInterface.dropTable("role_permissions");
}