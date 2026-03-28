// GET semua menu (yang belum dihapus / soft delete)
const GET_ALL_MENUS = `
  SELECT id, name, description, price, is_available, image_path, image_url, created_at
  FROM menus
  WHERE is_deleted = FALSE
  ORDER BY created_at DESC
`;

// GET menu berdasarkan ID
const GET_MENU_BY_ID = `
  SELECT id, name, description, price, is_available, image_path, image_url, created_at
  FROM menus
  WHERE id = $1 AND is_deleted = FALSE
`;

// POST buat menu baru
const CREATE_MENU = `
  INSERT INTO menus (name, description, price, is_available, image_path, image_url)
  VALUES ($1, $2, $3, $4, $5, $6)
  RETURNING *
`;

// PUT update menu berdasarkan ID
const UPDATE_MENU = `
  UPDATE menus
  SET name = $1,
      description = $2,
      price = $3,
      is_available = $4,
      image_path = $5,
      image_url = $6
  WHERE id = $7 AND is_deleted = FALSE
  RETURNING *
`;

// DELETE menu (soft delete) berdasarkan ID
const DELETE_MENU = `
  UPDATE menus
  SET is_deleted = TRUE
  WHERE id = $1 AND is_deleted = FALSE
  RETURNING *
`;

module.exports = {
  GET_ALL_MENUS,
  GET_MENU_BY_ID,
  CREATE_MENU,
  UPDATE_MENU,
  DELETE_MENU,
};
