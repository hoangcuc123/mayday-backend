import express from "express";
import dotenv from "dotenv";
dotenv.config();

import db from "./models/index.js";
import authRoutes from "./routes/AuthRoutes.js";
import errorHandler from "./middlewares/errorHandler.js";

const app = express();
app.use(express.json());

// routes
app.use("/api/auth", authRoutes);

// 404 handler
app.use((req, res, next) => {
    res.status(404).json({ message: `Route ${req.originalUrl} not found` });
});

// error handler cuối cùng
app.use(errorHandler);
app.use(errorHandler);

// sync db & start
const PORT = process.env.PORT || 3001;
(async () => {
    try {
        await db.sequelize.authenticate();
        await db.sequelize.sync();
        console.log("DB connected");
        app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    } catch (err) {
        console.error("Unable to connect to DB:", err);
    }
})();

