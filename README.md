# Production-ready Customer Processing API

### 1. Understand the business problem

A retail company receives customer registrations from its website.

Currently, it has these problems:
- Duplicate customer records.
- Invalid email addresses.
- Backend crashes when database operations fail.
- No proper logs for investigating errors.
- Repeated requests sometimes create duplicate records.

**Your job as the developer:** Build a reliable Customer Processing API using Node.js, Express.js, and MongoDB.

```text
React Frontend
      |
      v
Express API
      |
      v
Customer Routes
      |
      v
Customer Controller
      |
      v
Customer Service
      |
      v
Customer Repository / Model
      |
      v
MongoDB
```

### Test customer registration using postman 

> http://localhost:5001/api/customers

![alt text](img/image.png)

![alt text](img/image-1.png)

Expected first response: HTTP 201 Created.
--- 

If you submit the same request with the same idempotency key again, you should receive HTTP 200 OK and the existing customer rather than another database record.

#### Same email, different key - 	409

![alt text](img/image-2.png)

#### Invalid email - 	400

![alt text](img/image-3.png)


#### Missing required field -	400

![alt text](img/image-4.png)


Database unavailable at startup -	Application exits with error

## Run with Docker

Build the image from the repository root:

```sh
docker build -t customer-processing-api .
```

Run the API, providing a MongoDB URI that is reachable from inside the container:

```sh
docker run --rm -p 5000:5000 \
  -e MONGO_URI=mongodb://host.docker.internal:27017/customer_processing \
  customer-processing-api
```

The API listens on port `5000` by default. Override `PORT` and publish the matching container port if needed. The `.env` file is excluded from the image; pass configuration with environment variables or your container platform's secret/configuration mechanism.
