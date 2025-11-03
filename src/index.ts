import express from "express";
import cartRoutes from "./routes/cart-route";

const app = express();
const PORT = 3000;

// middleware untuk membaca JSON body
app.use(express.json());

// prefix API
app.use("/api/v1", cartRoutes);

// endpoint root
app.get("/", (req, res) => {
  res.json({ message: "Welcome to Express TypeScript API" });
});

app.listen(PORT, () => {
  console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
});
