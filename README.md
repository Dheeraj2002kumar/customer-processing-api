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

