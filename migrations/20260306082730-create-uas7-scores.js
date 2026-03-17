'use strict';

export async function up(queryInterface, Sequelize) {
    await queryInterface.createTable('uas7_scores', {

        id: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },

        patient_id: {
            type: Sequelize.INTEGER,
            allowNull: false,
            references: {
                model: 'patients',
                key: 'id'
            },
            onUpdate: 'CASCADE',
            onDelete: 'CASCADE'
        },

        medical_record_id: {
            type: Sequelize.INTEGER,
            allowNull: false,
            references: {
                model: 'medical_records',
                key: 'id'
            },
            onUpdate: 'CASCADE',
            onDelete: 'CASCADE'
        },

        score_date: {
            type: Sequelize.DATEONLY,
            allowNull: false
        },

        iss7: {
            type: Sequelize.INTEGER,
            allowNull: false
        },

        hss7: {
            type: Sequelize.INTEGER,
            allowNull: false
        },

        daily_score: {
            type: Sequelize.INTEGER,
            allowNull: false
        },

        note: {
            type: Sequelize.TEXT,
            allowNull: true
        },

        created_at: {
            allowNull: false,
            type: Sequelize.DATE
        },

        updated_at: {
            allowNull: false,
            type: Sequelize.DATE
        }
    });

    // index
    await queryInterface.addIndex('uas7_scores', ['patient_id']);
    await queryInterface.addIndex('uas7_scores', ['medical_record_id']);
    await queryInterface.addIndex('uas7_scores', ['score_date']);

    // 1 bệnh nhân chỉ 1 record / ngày
    await queryInterface.addIndex(
        'uas7_scores',
        ['patient_id', 'score_date'],
        { unique: true }
    );
}

export async function down(queryInterface, Sequelize) {
    await queryInterface.dropTable('uas7_scores');
}