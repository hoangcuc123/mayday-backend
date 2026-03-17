// middlewares/roleMiddleware.js

export function requireRole(role) {
    return (req, res, next) => {

        if (!req.user) {
            return res.status(401).json({
                message: "Chưa đăng nhập"
            });
        }

        // user chỉ có 1 role
        if (!req.user.role || req.user.role.name !== role) {
            return res.status(403).json({
                message: "Không có quyền truy cập"
            });
        }

        next();
    };
}