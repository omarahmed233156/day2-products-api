const Product = require("../models/product");

exports.getAllProducts = async (req, res, next) => {
  try {
    const products = await Product.getAllProducts();

    res.status(200).json({
      status: "success",
      results: products.length,
      data: {
        products
      }
    });
  } catch (error) {
    next(error);
  }
};

exports.getProductById = async (req, res, next) => {
  try {
    const id = Number(req.params.id);

    const product = await Product.getProductById(id);

    if (!product) {
      return res.status(404).json({
        status: "fail",
        message: "Product not found"
      });
    }

    res.status(200).json({
      status: "success",
      data: {
        product
      }
    });
  } catch (error) {
    next(error);
  }
};

exports.createProduct = async (req, res, next) => {
  try {
    const { name, price, category } = req.body;

    if (!name || price === undefined || !category) {
      return res.status(400).json({
        status: "fail",
        message: "name, price and category are required"
      });
    }

    const newProduct = await Product.createProduct({
      name,
      price,
      category
    });

    res.status(201).json({
      status: "success",
      data: {
        product: newProduct
      }
    });
  } catch (error) {
    next(error);
  }
};

exports.updateProduct = async (req, res, next) => {
  try {
    const id = Number(req.params.id);

    const updatedProduct = await Product.updateProduct(
      id,
      req.body
    );

    if (!updatedProduct) {
      return res.status(404).json({
        status: "fail",
        message: "Product not found"
      });
    }

    res.status(200).json({
      status: "success",
      data: {
        product: updatedProduct
      }
    });
  } catch (error) {
    next(error);
  }
};

exports.deleteProduct = async (req, res, next) => {
  try {
    const id = Number(req.params.id);

    const deletedProduct = await Product.deleteProduct(id);

    if (!deletedProduct) {
      return res.status(404).json({
        status: "fail",
        message: "Product not found"
      });
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
};