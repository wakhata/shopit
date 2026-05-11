const Product = require('../models/product');
const dotenv = require('dotenv');
const connectDatabase = require('../config/database');

const products = require('../data/products.json');

// Setting dotenv file
dotenv.config({ path: 'backend/config/config.env' });

connectDatabase();

const seedProducts = async () => {
    try {
        await Product.deleteMany();
        console.log('Products deleted successfully');
        await Product.insertMany(products);
        console.log('Products uploaded successfully');
        process.exit(0);
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
}

seedProducts();