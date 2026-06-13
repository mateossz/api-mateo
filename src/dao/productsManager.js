// Vamos a crear nuestro ProductsManager, que se encargará de gestionar nuestros productos. Este manager tendrá métodos para agregar, eliminar, actualizar y obtener productos.

const fs = require('fs').promises;
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const dataFilePath = path.join(__dirname, "../", "data");

// console.log(productsFilePath);

class ProductsManager {
  constructor() {
    this.productsFile = path.join(dataFilePath, "products.json");

  }
  // METODO PARA OBTENER TODOS LOS PRODUCTOS
    async getAllProducts() {
        try {
          const data = await fs.readFile(this.productsFile, 'utf-8');
          return JSON.parse(data);
        } catch (error) {
          console.error('Error al leer el archivo de productos:', error);
          throw error;
        }
    }

  // BUSCAR UN PRODUCTO POR ID
    async getProductById(id) {
      try {
          const products = await this.getAllProducts();
          const product = products.find((p) => p.id === id);
          if (!product) {
            throw new Error('Producto no encontrado');
          }
          return product;
        } catch (error) {
          console.error('Error al obtener producto por ID:', error);
          throw error;
        }
    }

  // CREAR UN NUEVO PRODUCTO
    async createProduct(productData) {   
      try {
        const { title, description, price, status, stock, category, thumbnails, code} = productData;
        if (!title || !description || !price || !stock || !code ) {
          throw new Error('Todos los campos son obligatorios');
        }

        const products = await this.getAllProducts();
        const newProduct = {
           id: uuidv4(), //GENERA UN ID UNICO PARA CADA PRODUCTO
           ...productData
          };
        products.push(newProduct);
        await fs.writeFile(this.productsFile, JSON.stringify(products, null, 2));
        return newProduct;
      } catch (error) {
          console.error('Error al crear producto:', error);
          throw error;
      }
    }

  // ACTUALIZAR PRODUCTOS
    async updateProduct(id, updatedData) {
      try {
        const products = await this.getAllProducts();
        const productIndex = products.findIndex((p) => p.id === id);
        if (productIndex === -1) {
          throw new Error(`Producto con  id ${id} no encontrado`);
        }
        const updatedProduct = { ...products[productIndex], ...updatedData };
        products[productIndex] = updatedProduct;
        await fs.writeFile(this.productsFile, JSON.stringify(products, null, 2));
        return products[productIndex];
      } catch (error) {
        console.error('Error al actualizar producto:', error);
        throw error;
      }
    }  

  // ELIMINAR PRODUCTOS
    async deleteProduct(id) {
      try {
        const products = await this.getAllProducts();
        const productIndex = products.findIndex(product => product.id === id);
        if (productIndex === -1) {
          throw new Error(`Producto con  id ${id} no encontrado`);
        }
        products.splice(productIndex, 1);
        await fs.writeFile(this.productsFile, JSON.stringify(products, null, 2));
        return {message: `Producto con id ${id} eliminado`};
      } catch (error) {
        console.error('Error al eliminar producto:', error);
        throw error;
      }
    }
}
module.exports = ProductsManager;
    

