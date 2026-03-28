const express = require("express");
const router = express.Router();
const menuController = require("../controllers/menuController");

// GET    /api/menus          → Ambil semua menu
router.get("/", menuController.getAllMenus);

// GET    /api/menus/:id      → Ambil menu berdasarkan ID
router.get("/:id", menuController.getMenuById);

// POST   /api/menus          → Buat menu baru
router.post("/", menuController.createMenu);

// PUT    /api/menus/:id      → Update menu berdasarkan ID
router.put("/:id", menuController.updateMenu);

// DELETE /api/menus/:id      → Hapus menu berdasarkan ID
router.delete("/:id", menuController.deleteMenu);

module.exports = router;
