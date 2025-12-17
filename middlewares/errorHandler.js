export default function errorHandler(err, req, res, next) {
    console.error('ERROR:', err)

    // Mặc định là lỗi server(500) nếu không có status: 400,401,...
    const statusCode = err.status || 500
    let message = err.message || 'Internal Server Error'

    // Nếu là lỗi của JWT thì trả message sau
    if (err.name === 'TokenExpiredError') {
        return res.status(401).json({
            success: false,
            message: 'Token hết hạn'
        })
    }
    if (err.name === 'JsonWebTokenError') {
        return res.status(401).json({
            success: false,
            message: 'Token không hợp lệ'
        })
    }
    // Trả JSON chuẩn
    return res.status(statusCode).json({
        success: false,
        message: message
    })
}