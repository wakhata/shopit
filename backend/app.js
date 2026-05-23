const express = require('express');
const path = require('path');
const fs = require('fs');
const os = require('os');
const app = express();

const uploadTmpDir = path.join(os.tmpdir(), 'shopit-uploads');
if (!fs.existsSync(uploadTmpDir)) {
    fs.mkdirSync(uploadTmpDir, { recursive: true });
}

// Express 5 defaults to the "simple" query parser, so bracket notation like
// price[gte] / price[lte] stays flat and breaks APIFeatures.filter(). Extended
// parsing (qs) nests price correctly for MongoDB operators.
app.set('query parser', 'extended');

// Import all middlewares
const cookieParser = require('cookie-parser');
const bodyParser = require('body-parser');
const fileUpload = require('express-fileupload');

// Import all middlewares
const errorMiddleware = require('./middlewares/errors');

app.use(express.json());
app.use(cookieParser());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(fileUpload({
    useTempFiles: true,
    tempFileDir: uploadTmpDir,
    limits: { fileSize: 2 * 1024 * 1024 }
}));

//Import all routes
const products = require('./routes/product');
const auth = require('./routes/auth');
const orders = require('./routes/order');
const payment = require('./routes/payment');

app.use('/api/v1', products);
app.use('/api/v1', auth);
app.use('/api/v1', orders);
app.use('/api/v1', payment);

// Middleware to handle errors
app.use(errorMiddleware);

module.exports = app;