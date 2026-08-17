const fs = require("fs").promises;
const path = require("path");

const dataPath = path.resolve(__dirname, "..", "data", "data.json");

class Product {
  static async getAllProducts() {
    const dataBuffer = await fs.readFile(dataPath);
    const data = JSON.parse(dataBuffer);

    return data.products;
  }

  static async getProductById(id) {
    const products = await this.getAllProducts();

    const product = products.find((product) => product.id === id);

    return product;
  }

  static async createProduct(productData) {
    const dataBuffer = await fs.readFile(dataPath);
    const data = JSON.parse(dataBuffer);

    const products = data.products;

    const lastProduct = products[products.length - 1];

    const newId = lastProduct
      ? lastProduct.id + 1
      : 1;

    const newProduct = {
      id: newId,
      ...productData
    };

    products.push(newProduct);

    await fs.writeFile(
      dataPath,
      JSON.stringify(data, null, 2)
    );

    return newProduct;
  }

  static async updateProduct(id, productData) {
    const dataBuffer = await fs.readFile(dataPath);
    const data = JSON.parse(dataBuffer);

    const productIndex = data.products.findIndex(
      (product) => product.id === id
    );

    if (productIndex === -1) {
      return null;
    }

    data.products[productIndex] = {
      ...data.products[productIndex],
      ...productData,
      id: id
    };

    await fs.writeFile(
      dataPath,
      JSON.stringify(data, null, 2)
    );

    return data.products[productIndex];
  }

  static async deleteProduct(id) {
    const dataBuffer = await fs.readFile(dataPath);
    const data = JSON.parse(dataBuffer);

    const productIndex = data.products.findIndex(
      (product) => product.id === id
    );

    if (productIndex === -1) {
      return null;
    }

    const deletedProduct = data.products.splice(
      productIndex,
      1
    )[0];

    await fs.writeFile(
      dataPath,
      JSON.stringify(data, null, 2)
    );

    return deletedProduct;
  }
}

module.exports = Product;