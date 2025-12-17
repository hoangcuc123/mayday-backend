import fs from "fs";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";
import Sequelize from "sequelize";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const basename = path.basename(__filename);
const env = process.env.NODE_ENV || "development";

const configPath = path.join(__dirname, "../config/config.json");
const configFile = JSON.parse(fs.readFileSync(configPath, "utf8"));
const config = configFile[env];

const db = {};

let sequelize;
if (config.use_env_variable) {
    sequelize = new Sequelize(process.env[config.use_env_variable], config);
} else {
    sequelize = new Sequelize(
        config.database,
        config.username,
        config.password,
        config
    );
}

const loadModels = async () => {
    const files = fs
        .readdirSync(__dirname)
        .filter(
            (file) =>
                file.indexOf(".") !== 0 &&
                file !== basename &&
                file.endsWith(".js") &&
                !file.endsWith(".test.js")
        );

    for (const file of files) {
        const fullPath = path.join(__dirname, file);

        const fileURL = pathToFileURL(fullPath).href;

        const modelModule = await import(fileURL);

        const model = modelModule.default(sequelize, Sequelize.DataTypes);
        db[model.name] = model;
    }
    Object.keys(db).forEach((modelName) => {
        if (typeof db[modelName].associate === "function") {
            db[modelName].associate(db);
        }
    });
};

await loadModels();

db.sequelize = sequelize;
db.Sequelize = Sequelize;

export default db;
