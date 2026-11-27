
const mongoose = require("mongoose");
require("dotenv").config();

const Product = require("./models/Product");

async function addProduct() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        
const products = [
    {
        name: "Wireless Headphones",
        price: 1499,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
        description: "High quality wireless headphones",
        stock: 20
    },
    {
        name: "Smart Watch",
        price: 2499,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
        description: "Modern smart watch",
        stock: 15
    },
    {
        name: "Running Shoes",
        price: 1999,
        category: "Fashion",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
        description: "Comfortable running shoes",
        stock: 25
    },
    {
        name: "Backpack",
        price: 999,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
        description: "Stylish everyday backpack",
        stock: 30
    },
    {
        name: "Camera",
        price: 4999,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500",
        description: "Digital camera",
        stock: 10
    },
    {
        name: "Sunglasses",
        price: 799,
        category: "Fashion",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500",
        description: "Stylish sunglasses",
        stock: 40
    }
];

for (const product of products) {
    await Product.updateOne(
        { name: product.name },
        { $set: product },
        { upsert: true }
    );
}

console.log("6 products added or updated successfully!");

        console.log("Product added successfully!");
        console.log(product);

    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        await mongoose.disconnect();
    }
}

addProduct();
