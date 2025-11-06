import { getPool } from "../config/dbConfig.js";

export const getAllProducts = async () => {
  const [rows] = await getPool().query("SELECT * FROM products ORDER BY id DESC");
  return rows;
};

export const getProductById = async (id) => {
  const [rows] = await getPool().query("SELECT * FROM products WHERE id = ?", [id]);
  return rows[0] || null;
};

export const createProduct = async (product) => {
  const { name, type, price, quantity, description, image_url } = product;
  const [result] = await getPool().query(
    "INSERT INTO products (name, type, price, quantity, description, image_url) VALUES (?, ?, ?, ?, ?, ?)",
    [name, type, price, quantity, description ?? null, image_url ?? null]
  );
  return { id: result.insertId, ...product };
};

export const updateProduct = async (id, product) => {
  const { name, type, price, quantity, description, image_url } = product;
  await getPool().query(
    `UPDATE products SET name = ?, type = ?, price = ?, quantity = ?, description = ?, image_url = ? WHERE id = ?`,
    [name, type, price, quantity, description ?? null, image_url ?? null, id]
  );
  return { id, ...product };
};

export const deleteProduct = async (id) => {
  await getPool().query("DELETE FROM products WHERE id = ?", [id]);
};


