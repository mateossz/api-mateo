const express = require('express');
const app = express();
const PORT = 8080;

const ProductsManager = require('./dao/productsManager');
const productsDaos = new ProductsManager();

const CartManager = require('./dao/cartManager');
const cartsDaos = new CartManager();

// INICIO CON HTML + CSS
const style = ` 
body {
            background-color: #213C51;
            font-family: Arial, sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
        }
        h1 {    
            color: whithesmoke;
        }
`;
const html = `
<!DOCTYPE html>
<html lang="en"> 
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">  
    <title>Document</title>
    <style>
    $<style>    
    </style>
</head>
<body>
    <h1>BIENVENID@ A MI SERVIDOR</h1>
</body>
</html>
`;

// FUNCION MIDDLEWARE
function logger(req, res, next) {
    const start = Date.now();
    res.on("finish", ()=>{
        const duration = Date.now() - start;
        const respuesta = `${new Date().toISOString()} | ${req.method} ${req.originalUrl} | ${res.statusCode} | ${duration}ms`
        console.log(respuesta)
        req.infoExtra = respuesta;
    });

    next();
}

app.use(logger);

app.use(express.urlencoded({ extended: true}));

app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).send(html);
});

//  http://localhost:8080/  <- GET RAIZ -> RESPUESTA: HTML + CSS

// ------------------ROUTES-------------------------
// 
// get '/'
app.get('/api/products', async (req, res) => {
    try {
        const products = await productsDaos.getAllProducts();
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener productos' });
    }
});

// get '/:id'
app.get('/api/products/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const product = await productsDaos.getProductById(id);
        if (!product) {
            return res.status(404).json({ error: 'Product not found' });
        }
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching product' });
    }
});

// post '/'
app.post('/api/products', async (req, res) => {
    const productData = req.body;
    try {
        const newProduct = await productsDaos.createProduct(req.body);
        res.status(201).json(newProduct);
    } catch (error) {
        res.status(500).json({ error: 'Error creating product' });
    }
});

/* 
EJEMPLO DE USO
newProduct{
    "id": ,
    "title": "",
    "description": "",
    "price": ,
    "status": "",
    "stock": ,
    "category": ""
}



*/


// put '/:id'
app.put('/api/products/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const updatedProduct = await productsDaos.updateProduct(id, req.body);
        if (!updatedProduct) {
            return res.status(404).json({ error: 'Product not found' });
        }
        res.status(200).json(updatedProduct);
    } catch (error) {
        res.status(500).json({ error: 'Error updating product' });
    }
});

// delete '/:id'
app.delete('/api/products/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const removeProduct = await productsDaos.deleteProduct(id);
        if (!removeProduct) {
            return res.status(404).json({ error: 'Product not found' });
        }
        res.status(200).json({ message: 'Product deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Error deleting product' });
    }
});


// -------------------------------------------

// POST /api/carts/ - Crear un nuevo carrito
app.post('/api/carts', async (req, res) => {
  try {
    const newCart = await cartsDaos.createCart();
    res.status(201).json(newCart);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear carrito' });
  }
});

// GET /api/carts/:cid - Ver productos de un carrito
app.get('/api/carts/:cid', async (req, res) => {
  try {
    const { cid } = req.params;
    const cart = await cartsDaos.getCartById(cid);
    res.status(200).json(cart.products);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener carrito' });
  }
});

// POST /api/carts/:cid/product/:pid - Agregar producto al carrito
app.post('/api/carts/:cid/product/:pid', async (req, res) => {
  try {
    const { cid, pid } = req.params;
    const updatedCart = await cartsDaos.addProductToCart(cid, pid);
    res.status(200).json(updatedCart);
  } catch (error) {
    res.status(500).json({ error: 'Error al agregar producto al carrito' });
  }
});

module.exports = { app };

/* 
app{
**CRUD** (RUTAS)

use: MIDDLEWARES Y MODULARIZAR RUTAS
post: CREAR
put: ACTUALIZAR
delete: ELIMINAR
get: LEER

listen: esto es el arranque del SERVER

}


const port = 8080;
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
});
*/