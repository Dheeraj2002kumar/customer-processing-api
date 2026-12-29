const { success } = require("zod");
const logger = require("../utils/logger")

const errorHandler = (error, req, res, next) => {

    logger.error({
        message: error.message,
        method: req.method,
        url: req.originalUrl
    });

    const statusCode = error.statusCode || 500;

    res.status(statusCode).json({
        success: false,
        message: statusCode === 500 ? "Internal server error" : error.message
    })
}

module.exports = errorHandler;