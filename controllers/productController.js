import Product from "../models/Product.js";

// GET ALL PRODUCTS
export const getProducts= async(req,res)=>{
    try{
        const Products = await Product.find({});
        res.status (200).json(Products);
    }catch(error){
        res.status(500).json({
            message: error.message, 
        });
    };
};

export const createProduct = async (req, res) => {
  try {
    const {
      name,
      brand,
      price,
      description,
      category,
      countInStock,
    } = req.body;

    const product = await Product.create({
      name,
      brand,
      price,
      description,
      category,
      countInStock,
      imageUrl: req.file.path, // Cloudinary URL
    });

    res.status(201).json(product);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};
// detail page
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};