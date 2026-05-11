const express = require('express');
const app = express();

// Import all middlewares
const errorMiddleware = require('./middlewares/errors');

app.use(express.json());

//Import all routes
const products = require('./routes/product');

app.use('/api/v1', products);

// Middleware to handle errors
app.use(errorMiddleware);

module.exports = app;