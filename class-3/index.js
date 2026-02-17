const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config({ path: ".env" });

mongoose
  .connect(process.env.url)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

let productSchema = new mongoose.Schema({
    productName : {
        type : String,
        required : true
    },

    productPrice : {
        type : String,
        required : true
    },

    inStock : {
        type : Boolean,
        required : true
    },
    
    category : {
        type : String
    }

})

let Product = mongoose.model("Product", productSchema);

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.get("/api/products", (req, res) => {
  res.send("Server on");
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});


app.post("/api/products", async (req, res) => {
    const body = req.body;
    await Product.create({
        productName: body.productName,
        productPrice: body.productPrice,
        inStock: body.inStock,
        category: body.category
    })

    res.status(201).send({
        message: "Product created successfully"
    })

    
})