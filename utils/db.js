import db from "../config/database.js";

/**
 * Finds all records in a table.
 * @param {string} table - name of the table.
 * @param {object} [options] - Optional query options.
 * @param {Array<[string, string]>} [options.order] - Order clause.
 * @returns {Promise<Array>} A promise that resolves to an array of records.
 */
const findAll = async (table, { order } = {}) => {
  const orderClause =
    order && order.length ? `ORDER BY "${order[0][0]}" ${order[0][1]}` : "";
  const res = await db.query(`SELECT * FROM ${table} ${orderClause}`);
  return res.rows;
};

/**
 * Finds a single record by a specific condition.
 * @param {string} table - name of the table.
 * @param {object} options - Query options.
 * @param {object} options.where - The WHERE clause.
 * @returns {Promise<object|null>} A promise that resolves to the record or null if not found.
 */
const findOne = async (table, { where }) => {
  const key = Object.keys(where)[0];
  const val = where[key];
  const res = await db.query(
    `SELECT * FROM ${table} WHERE "${key}" = $1 LIMIT 1`,
    [val]
  );
  return res.rows[0] || null;
};

/**
 * Finds a record by its primary key.
 * @param {string} table - name of the table.
 * @param {number|string} id - primary key of the record.
 * @returns {Promise<object|null>} A promise that resolves to the record or null if not found.
 */
const findByPk = async (table, id) => {
  const res = await db.query(`SELECT * FROM ${table} WHERE "id" = $1 LIMIT 1`, [
    id,
  ]);
  return res.rows[0] || null;
};

/**
 * Creates a new record in a table.
 * @param {string} table - name of the table.
 * @param {object} data - data for the new record.
 * @returns {Promise<object>} A promise that resolves to the newly created record.
 */
const create = async (table, data) => {
  const keys = Object.keys(data);
  const values = Object.values(data);
  const cols = keys.map((k) => `"${k}"`).join(", ");
  const params = keys.map((_, i) => `$${i + 1}`).join(", ");
  const res = await db.query(
    `INSERT INTO ${table} (${cols}) VALUES (${params}) RETURNING *`,
    values
  );
  return res.rows[0];
};

/**
 * Deletes records from a table based on a condition.
 * @param {string} table - name of the table.
 * @param {object} options - Query options.
 * @param {object} options.where - The WHERE clause for deletion
 * @returns {Promise<void>}
 */
const destroy = async (table, { where }) => {
  const key = Object.keys(where)[0];
  const val = where[key];
  await db.query(`DELETE FROM ${table} WHERE "${key}" = $1`, [val]);
};

export default {
  findAll,
  findOne,
  findByPk,
  create,
  destroy,
};
