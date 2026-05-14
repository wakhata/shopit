const express = require('express');
const app = express();

// Express 5 defaults to the "simple" query parser, so bracket notation like
// price[gte] / price[lte] stays flat and breaks APIFeatures.filter(). Extended
// parsing (qs) nests price correctly for MongoDB operators.
app.set('query parser', 'extended');

const cookieParser = require('cookie-parser');

// Import all middlewares
const errorMiddleware = require('./middlewares/errors');

app.use(express.json());
app.use(cookieParser());

//Import all routes
const products = require('./routes/product');
const auth = require('./routes/auth');
const orders = require('./routes/order');

app.use('/api/v1', products);
app.use('/api/v1', auth);
app.use('/api/v1', orders);

// Middleware to handle errors
app.use(errorMiddleware);

module.exports = app;