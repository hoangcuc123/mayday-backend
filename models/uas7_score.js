import { Model } from "sequelize";

export default (sequelize, DataTypes) => {
    class Uas7Score extends Model {
        static associate(models) {

            // liên kết với bệnh nhân (User)
            Uas7Score.belongsTo(models.User, {
                foreignKey: "patient_id",
                as: "patient",
            });

            // liên kết với bệnh án
            Uas7Score.belongsTo(models.MedicalRecord, {
                foreignKey: "medical_record_id",
                as: "medical_record",
            });
        }
    }

    Uas7Score.init(
        {
            id: {
                type: DataTypes.INTEGER.UNSIGNED,
                primaryKey: true,
                autoIncrement: true,
            },

            patient_id: {
                type: DataTypes.INTEGER.UNSIGNED,
                allowNull: false,
            },

            medical_record_id: {
                type: DataTypes.INTEGER.UNSIGNED,
                allowNull: true,
            },

            // ngày ghi nhận
            date: {
                type: DataTypes.DATEONLY,
                allowNull: false,
            },

            // điểm ngứa (0–3)
            itch_score: {
                type: DataTypes.INTEGER,
                allowNull: false,
                validate: {
                    min: 0,
                    max: 3,
                },
            },

            // điểm nổi mề đay (0–3)
            hives_score: {
                type: DataTypes.INTEGER,
                allowNull: false,
                validate: {
                    min: 0,
                    max: 3,
                },
            },

            // tổng điểm ngày (0–6)
            daily_score: {
                type: DataTypes.VIRTUAL,
                get() {
                    return this.itch_score + this.hives_score;
                },
            },

            created_at: {
                type: DataTypes.DATE,
            },

            updated_at: {
                type: DataTypes.DATE,
            },
        },
        {
            sequelize,
            modelName: "Uas7Score",
            tableName: "uas7_scores",
            underscored: true,
        }
    );

    return Uas7Score;
};