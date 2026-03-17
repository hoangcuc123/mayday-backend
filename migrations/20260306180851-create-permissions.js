'use strict';
export async function up(queryInterface, Sequelize) {
    await queryInterface.createTable("permissions", {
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

        created_at: Sequelize.DATE,
        updated_at: Sequelize.DATE
    });
}

export async function down(queryInterface) {
    await queryInterface.dropTable("permissions");
}