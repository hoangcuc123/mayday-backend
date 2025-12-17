import express from "express";
import dotenv from "dotenv";
dotenv.config();

import * as dbModule from "./models/index.js";
import authRoutes from "./routes/AuthRoutes.js";
import templateRoutes from './routes/TemplateRoutes.js';
import userRoutes from "./routes/UserRoutes.js";

import errorHandler from "./middlewares/errorHandler.js";

const db = dbModule.default;
const app = express();
app.use(express.json());

// routes
app.use("/api/auth", authRoutes);
app.use('/api/templates', templateRoutes);
app.use("/api/users", userRoutes)

// 404 handler
app.use((req, res) => {
    res.status(404).json({ message: `Route ${req.originalUrl} not found` });
});

// error handler
app.use(errorHandler);

const PORT = process.env.PORT || 3001;
(async () => {
    try {
        await db.sequelize.authenticate();
        console.log("DB connected successfully");
        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    } catch (err) {
        console.error("Unable to connect to DB:", err);
    }
})();