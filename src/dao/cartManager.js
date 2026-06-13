const fs = require('fs').promises;
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const dataFilePath = path.join(__dirname, '../', 'data');

class CartManager {
  constructor() {
    this.cartsFile = path.join(dataFilePath, 'carts.json');
  }

  // OBTENER TODOS LOS CARRITOS
  async getAllCarts() {
    try {
      const data = await fs.readFile(this.cartsFile, 'utf-8');
      return JSON.parse(data);
    } catch (error) {
      console.error('Error al leer el archivo de carritos:', error);
      throw error;
    }
  }

  // CREAR UN NUEVO CARRITO
  async createCart() {
    try {
      const carts = await this.getAllCarts();
      const newCart = {
        id: uuidv4(),
        products: []
      };
      carts.push(newCart);
      await fs.writeFile(this.cartsFile, JSON.stringify(carts, null, 2));
      return newCart;
    } catch (error) {
      console.error('Error al crear carrito:', error);
      throw error;
    }
  }

  // OBTENER UN CARRITO POR ID
  async getCartById(id) {
    try {
      const carts = await this.getAllCarts();
      const cart = carts.find((c) => c.id === id);
      if (!cart) {
        throw new Error(`Carrito con id ${id} no encontrado`);
      }
      return cart;
    } catch (error) {
      console.error('Error al obtener carrito por ID:', error);
      throw error;
    }
  }

  // AGREGAR PRODUCTO AL CARRITO
  async addProductToCart(cid, pid) {
    try {
      const carts = await this.getAllCarts();
      const cartIndex = carts.findIndex((c) => c.id === cid);
      if (cartIndex === -1) {
        throw new Error(`Carrito con id ${cid} no encontrado`);
      }

      const cart = carts[cartIndex];
      const productIndex = cart.products.findIndex((p) => p.product === pid);

      if (productIndex !== -1) {
        // Si el producto ya existe en el carrito, incrementa quantity
        cart.products[productIndex].quantity += 1;
      } else {
        // Si no existe, lo agrega con quantity 1
        cart.products.push({ product: pid, quantity: 1 });
      }

      carts[cartIndex] = cart;
      await fs.writeFile(this.cartsFile, JSON.stringify(carts, null, 2));
      return cart;
    } catch (error) {
      console.error('Error al agregar producto al carrito:', error);
      throw error;
    }
  }
}

module.exports = CartManager;