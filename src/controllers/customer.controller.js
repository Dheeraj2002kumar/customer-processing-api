const { z, success } = require("zod")
const customerService = require("../services/customer.service")
const logger = require("../utils/logger")

const customerSchema = z.object({
    name: z.string().trim().min(2),
    email: z.string().trim().email(),
    phone: z.string().trim().min(10)
});

const createCustomer = async (req, res, next) => {
    try {
        const validation = customerSchema.safeParse(req.body);

        if (!validation.success){
            return res.status(400).json({
                success: false,
                errors: validation.error.issues
            });
        }

        const idempotencyKey = req.get("Idempotency-Key")

        const result = await customerService.createCustomer(
            validation.data,
            idempotencyKey
        );

        logger.info({
            message: "Customer processing completed",
            customerId: result.customer._id,
            alreadyProcessed: result.alreadyProcessed
        });

        return res.status(result.alreadyProcessed ? 200 : 201).json({
            success: true,
            message: result.alreadyProcessed ? "Previously processed request returned" : "Customer created successfully",
            data: result.customer
        });

    } catch (error){
        next(error);
    }
};

module.exports = { createCustomer };