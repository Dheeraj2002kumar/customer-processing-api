const Customer = require("../models/customer.model")

const createCustomer = async (data, idempotencyKey) => {

    // check whether this operation was already processed
    if (idempotencyKey){
        const existingRequest = await Customer.findOne({
            idempotencyKey
        });

        if (existingRequest){
            return {
                customer: existingRequest,
                alreadyProcessed: true
            };
        }
    }

    // check for existing customer
    const existingCustomer = await Customer.findOne({
        email: data.email.toLowerCase()
    });

    if (existingCustomer){
        const error = new Error("Customer already exists");
        error.statusCode = 409
        throw error;
    }

    try{
        const customer = await Customer.create({
            ...data,
            email: data.email.toLowerCase(),
            idempotencyKey       
        });

        return {
            customer, 
            alreadyProcessed: false
        };

    } catch (error){
        // handle concurrent request using the same key
        if (error.code === 11000 && idempotencyKey){
            const existingRequest = await Customer.findOne({
                idempotencyKey
            });

            if (existingRequest){
                return {
                    customer: existingRequest,
                    alreadyProcessed: true
                };
            }
        }

        if (error.code === 11000){
            const duplicateError = new Error("Customer already exists")
            duplicateError.statusCode = 409
            throw duplicateError;
        }

        throw error
    }
}

module.exports = { createCustomer };