const mongoose = require("mongoose")
const { required, lowercase } = require("zod/mini")

const customerSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            require: true,
            trim: true
        },

        email: {
            type: String, 
            required: true,
            lowercase: true,
            unique: true,
            trim: true
        }, 

        phone: {
            type: String,
            required: true
        },

        idempotencyKey: {
            type: String,
            unique: true,
            sparse: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Customer", customerSchema);