const pool = require("../config/db");
const queries = require("../queries/menuQueries");

// =============================================
// GET  /api/menus  —  Ambil semua data menu
// =============================================
const getAllMenus = async (req, res) => {
  try {
    const result = await pool.query(queries.GET_ALL_MENUS);

    res.status(200).json({
      success: true,
      message: "Berhasil mengambil semua data menu",
      total: result.rows.length,
      data: result.rows,
    });
  } catch (error) {
    console.error("Error getAllMenus:", error.message);
    res.status(500).json({
      success: false,
      message: "Gagal mengambil data menu",
      error: error.message,
    });
  }
};

// =============================================
// GET  /api/menus/:id  —  Ambil menu by ID
// =============================================
const getMenuById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(queries.GET_MENU_BY_ID, [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: `Menu dengan id '${id}' tidak ditemukan`,
      });
    }

    res.status(200).json({
      success: true,
      message: "Berhasil mengambil data menu",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Error getMenuById:", error.message);
    res.status(500).json({
      success: false,
      message: "Gagal mengambil data menu",
      error: error.message,
    });
  }
};

// =============================================
// POST  /api/menus  —  Buat menu baru
// =============================================
const createMenu = async (req, res) => {
  try {
    const { name, description, price, is_available, image_path, image_url } =
      req.body;

    // Validasi field wajib
    if (!name || price === undefined) {
      return res.status(400).json({
        success: false,
        message: "Field 'name' dan 'price' wajib diisi",
      });
    }

    const result = await pool.query(queries.CREATE_MENU, [
      name,
      description || null,
      price,
      is_available !== undefined ? is_available : true,
      image_path || null,
      image_url || null,
    ]);

    res.status(201).json({
      success: true,
      message: "Menu baru berhasil ditambahkan",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Error createMenu:", error.message);
    res.status(500).json({
      success: false,
      message: "Gagal menambahkan menu baru",
      error: error.message,
    });
  }
};

// =============================================
// PUT  /api/menus/:id  —  Update menu by ID
// =============================================
const updateMenu = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, price, is_available, image_path, image_url } =
      req.body;

    // Validasi field wajib
    if (!name || price === undefined) {
      return res.status(400).json({
        success: false,
        message: "Field 'name' dan 'price' wajib diisi",
      });
    }

    const result = await pool.query(queries.UPDATE_MENU, [
      name,
      description || null,
      price,
      is_available !== undefined ? is_available : true,
      image_path || null,
      image_url || null,
      id,
    ]);

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: `Menu dengan id '${id}' tidak ditemukan`,
      });
    }

    res.status(200).json({
      success: true,
      message: "Data menu berhasil diperbarui",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Error updateMenu:", error.message);
    res.status(500).json({
      success: false,
      message: "Gagal memperbarui data menu",
      error: error.message,
    });
  }
};

// =============================================
// DELETE  /api/menus/:id  —  Hapus menu by ID
// =============================================
const deleteMenu = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(queries.DELETE_MENU, [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: `Menu dengan id '${id}' tidak ditemukan`,
      });
    }

    res.status(200).json({
      success: true,
      message: "Menu berhasil dihapus",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Error deleteMenu:", error.message);
    res.status(500).json({
      success: false,
      message: "Gagal menghapus menu",
      error: error.message,
    });
  }
};

module.exports = {
  getAllMenus,
  getMenuById,
  createMenu,
  updateMenu,
  deleteMenu,
};
