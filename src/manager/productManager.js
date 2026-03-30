import fs from "fs";

export default class ProductManager {
  constructor(path) {
    this.path = path;
  }

  // Leer productos del archivo JSON
  getProducts() {
    if (!fs.existsSync(this.path)) {
      return [];
    }

    const data = fs.readFileSync(this.path, "utf8");

    // Si el archivo está vacío, devolver array vacío
    if (!data.trim()) {
      return [];
    }

    return JSON.parse(data);
  }

  // Guardar productos en el archivo JSON
  saveProducts(products) {
    fs.writeFileSync(this.path, JSON.stringify(products, null, 2));
  }

  // Agregar un producto nuevo
  addProduct(product) {
    const products = this.getProducts();

    const newId =
      products.length > 0
        ? products[products.length - 1].id + 1
        : 1;

    const newProduct = {
      id: newId,
      title: product.title,
      price: Number(product.price)
    };

    products.push(newProduct);

    this.saveProducts(products);

    return newProduct;
  }
}