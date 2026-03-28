const express = require("express");
const cors = require("cors");
require("dotenv").config();

const menuRoutes = require("./src/routes/menuRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Root endpoint
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "🍽️  Menu REST API is running!",
    endpoints: {
      getAllMenus: "GET    /api/menus",
      getMenuById: "GET    /api/menus/:id",
      createMenu: "POST   /api/menus",
      updateMenu: "PUT    /api/menus/:id",
      deleteMenu: "DELETE /api/menus/:id",
    },
  });
});

// Routes
app.use("/api/menus", menuRoutes);

// Handle 404
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Endpoint tidak ditemukan",
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
  console.log(`📡 API endpoint: http://localhost:${PORT}/api/menus`);
});
