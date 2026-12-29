const express = require("express")
const pinoHttp = require("pino-http")

const customerRoutes = require("./routes/customer.routes")
const errorHandler = require("./middleware/error.middleware")
const logger = require("./utils/logger")
const { success } = require("zod")

const app = express();

app.use(express.json())

app.use(pinoHttp({ logger }))

app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Customer API is runing"
    })
})

app.use("/api/customers", customerRoutes)

app.use(errorHandler)

module.exports = app;