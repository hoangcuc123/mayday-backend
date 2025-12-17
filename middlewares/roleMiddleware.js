export const requireAdmin = (req, res, next) => {
    if (req.user.role_type !== 'admin') {
        return res.status(400).json({
            message: 'Yêu cầu quyền admin'
        })
    }
    next();
}