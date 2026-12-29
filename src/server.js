require("dotenv").config();

const app = require("./app")
const connectDB = require("./config/database")
const logger = require("./utils/logger")

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try{
        await connectDB();

        app.listen(PORT, () => {
            logger.info(`server running on port ${PORT}`)
        })
    } catch (error){
        logger.fatal({
            message: "Server startup failed",
            error: error.message
        })

        process.exit(1)
    }
};

startServer();