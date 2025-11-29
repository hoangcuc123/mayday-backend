const errorHandler = (err, req, res, next) => {

    console.error(err.stack);

    const statusCode = err.statusCode ||
        err.status ||
        res.statusCode === 200 ? 500 : res.statusCode;

    const response = {
        message: err.message || 'Lỗi máy chủ',
    };
    if (process.env.NODE_ENV === 'development') {
        response.stack = err.stack;
        if (err.name === 'SequelizeUniqueConstraintError' && err.errors) {
            response.message = `Trường ${err.errors[0].path} đã tồn tại.`;
            response.statusCode = 409; // Conflict
        }
    } else {
        response.message = response.message === 'Lỗi Máy Chủ Nội bộ'
            ? 'Đã xảy ra lỗi hệ thống.' : response.message;
    }

    res.status(statusCode).json(response);
};

export default errorHandler;