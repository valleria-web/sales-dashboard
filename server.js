/*
import Sale from "./models/Sale.js";
import Product from "./models/Product.js";
import Client from "./models/Client.js";
import EnumProductType from "./models/EnumProductType.js";
*/

/*
import ProductModel from "./database/schemas/ProductSchema.js";
import ClientModel from "./database/schemas/ClientSchema.js";
import SaleModel from "./database/schemas/SaleSchema.js";
*/

import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import connectDB from "./db.js";
import SalesController from "./controllers/SalesController.js";

const app = express();
const port = 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname, "public")));

connectDB();

app.get("/api/sales", SalesController.getAllSales);

app.listen(port, () => {
  console.log(`Servidor iniciado en: http://localhost:${port}`);
});



/* Endpoint de prueba con datos mock (sin base de datos)
app.get("/api/sales", (req, res) => {
  const client1 = new Client("Ana", "ana@gmail.com");
  const client2 = new Client("Bob", "bob@gmail.com");

  const product1 = new Product(EnumProductType.LAPTOP, "MacBook Air M3", 1299);
  const product2 = new Product(EnumProductType.SMARTPHONE, "S20", 700);

  const sale1 = new Sale([product1, product2], client1);
  const sale2 = new Sale([product2], client2);

  res.json([sale1.getData(), sale2.getData()]);
});
*/

/*
// Endpoint para guardar datos crudos en MongoDB
app.get("/api/save-demo", async (req, res) => {
  const client = new ClientModel({
    name: "Ana",
    email: `ana${Date.now()}@gmail.com`,
  });
  const client2 = new ClientModel({
    name: "Bob",
    email: `bob${Date.now()}@gmail.com`,
  });

  const product1 = new ProductModel({
    type: "Laptop",
    name: "MacBook Air M3",
    price: 1299,
  });
  const product2 = new ProductModel({
    type: "Smartphone",
    name: "S20",
    price: 700,
  });

  const total = product1.price + product2.price;

  const sale = new SaleModel({
    date: new Date().toISOString(),
    client: client.toObject(),
    products: [product1.toObject(), product2.toObject()],
    total,
  });

  const sale2 = new SaleModel({
    date: new Date().toISOString(),
    client: client2.toObject(),
    products: [product1.toObject()],
    total,
  });

  try {
    await client.save();
    await client2.save();
    await product1.save();
    await product2.save();
    await sale.save();
    await sale2.save();

    res.status(201).json({ message: "Datos guardados en MongoDB" });
  } catch (error) {
    console.error("Error al guardar:", error);
    res.status(500).json({ error: "Error al guardar en MongoDB" });
  }
});

*/

app.listen(port, () => {
  console.log(`Servidor iniciado en: http://localhost:${port}`);
});
