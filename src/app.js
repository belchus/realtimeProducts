import express from "express";
import { engine } from "express-handlebars";
import { createServer } from "http";
import { Server } from "socket.io";
import ProductManager from "./manager/productManager.js";

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer);

const productManager = new ProductManager("./products.json");
const PORT = 3000;

// Configuración de Handlebars
app.engine("handlebars", engine());
app.set("view engine", "handlebars");
app.set("views", "./views");

// Middleware para leer formularios
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Ruta normal: muestra productos desde el JSON
app.get("/", (req, res) => {
  const products = productManager.getProducts();

  res.render("home", { products });
});

// Ruta realtimeproducts: muestra productos + formulario en tiempo real
app.get("/realtimeproducts", (req, res) => {
  const products = productManager.getProducts();

  res.render("realtimeproducts", { products });
});

// Conexión de Socket.IO
io.on("connection", (socket) => {
  console.log("Cliente conectado");

  // Cuando un cliente manda un producto nuevo
  socket.on("newProduct", (product) => {
    productManager.addProduct(product);

    // Leer lista actualizada
    const updatedProducts = productManager.getProducts();

    // Enviar la lista actualizada a todos los clientes
    io.emit("updateProducts", updatedProducts);
  });

  socket.on("disconnect", () => {
    console.log("Cliente desconectado");
  });
});

httpServer.listen(PORT, () => {
  console.log(`Servidor funcionando en http://localhost:${PORT}`);
});