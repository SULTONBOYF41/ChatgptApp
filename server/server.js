import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// Demo products (keyin DB bilan almashtirasiz)
const products = [
  { id: 1, name: "Red Velvet Cake", price: 14.9, image: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55", category: "Cakes", description: "Soft and creamy red velvet with cream cheese." },
  { id: 2, name: "Strawberry Tart", price: 9.5, image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e", category: "Tarts" },
  { id: 3, name: "Chocolate Cupcake", price: 3.9, image: "https://images.unsplash.com/photo-1509440159598-8b09d793d0e6", category: "Cupcakes" }
];

// GET /api/products
app.get("/api/products", (req, res) => {
  res.json(products);
});

// GET /api/products/:id
app.get("/api/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const prod = products.find((p) => p.id === id);
  if (!prod) return res.status(404).json({ error: "Not found" });
  res.json(prod);
});

// POST /api/orders
app.post("/api/orders", (req, res) => {
  const order = req.body;
  // Bu yerda DB ga saqlaysiz, hozircha demo:
  console.log("New order:", order);
  res.json({ ok: true, orderId: String(Date.now()) });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
