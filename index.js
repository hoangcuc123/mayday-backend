import express from "express";
import dotenv from "dotenv";
dotenv.config();

import * as dbModule from "./models/index.js";
import authRoutes from "./routes/AuthRoutes.js";
import templateRoutes from './routes/TemplateRoutes.js';
import uas7Routes from "./routes/uas7Routes.js";
import userRoutes from "./routes/UserRoutes.js";
import roleRoutes from "./routes/RoleRoutes.js";
import permissionRoutes from "./routes/PermissionRoutes.js";
import role_permissionRoutes from "./routes/RolePermissionRoutes.js";

import errorHandler from "./middlewares/errorHandler.js";

const db = dbModule.default;
const app = express();
app.use(express.json());

// routes
app.use("/api/auth", authRoutes);
app.use('/api/templates', templateRoutes);
app.use("/api/uas7", uas7Routes);
app.use("/api/users", userRoutes);
app.use("/api/roles", roleRoutes);
app.use("/api/permissions", permissionRoutes);
app.use("/api/role_permissions", role_permissionRoutes);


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