'use strict';
export async function up(queryInterface, Sequelize) {
    await queryInterface.createTable("roles", {
        id: {
            type: Sequelize.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },

        name: {
            type: Sequelize.STRING,
            unique: true
        },

        description: {
            type: Sequelize.STRING
        },

        created_at: {
            type: Sequelize.DATE
        },

        updated_at: {
            type: Sequelize.DATE
        }
    });
}

export async function down(queryInterface) {
    await queryInterface.dropTable("roles");
}