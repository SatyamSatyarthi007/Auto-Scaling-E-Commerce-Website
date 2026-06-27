const db = require('../config/db');

/**
 * User model — database operations for the users table.
 */
const UserModel = {
  /**
   * Find a user by email address.
   * @param {string} email
   * @returns {Promise<object|null>}
   */
  async findByEmail(email) {
    const result = await db.query('SELECT * FROM users WHERE email = $1', [email]);
    return result.rows[0] || null;
  },

  /**
   * Find a user by ID (excludes password hash).
   * @param {number} id
   * @returns {Promise<object|null>}
   */
  async findById(id) {
    const result = await db.query(
      'SELECT id, name, email, role, avatar_url, created_at, updated_at FROM users WHERE id = $1',
      [id]
    );
    return result.rows[0] || null;
  },

  /**
   * Create a new user.
   * @param {string} name
   * @param {string} email
   * @param {string} passwordHash - bcrypt hash of the password.
   * @param {string} [role='customer']
   * @returns {Promise<object>} The newly created user (without password).
   */
  async create(name, email, passwordHash, role = 'customer') {
    const result = await db.query(
      `INSERT INTO users (name, email, password, role)
       VALUES ($1, $2, $3, $4)
       RETURNING id, name, email, role, avatar_url, created_at, updated_at`,
      [name, email, passwordHash, role]
    );
    return result.rows[0];
  },

  /**
   * Get all users (admin use). Excludes passwords.
   * @returns {Promise<object[]>}
   */
  async getAll() {
    const result = await db.query(
      'SELECT id, name, email, role, avatar_url, created_at, updated_at FROM users ORDER BY created_at DESC'
    );
    return result.rows;
  },

  /**
   * Get the total count of users.
   * @returns {Promise<number>}
   */
  async getCount() {
    const result = await db.query('SELECT COUNT(*)::int AS count FROM users');
    return result.rows[0].count;
  },

  /**
   * Update a user's profile fields.
   * @param {number} id
   * @param {object} data - Fields to update (name, avatar_url).
   * @returns {Promise<object|null>} Updated user or null.
   */
  async updateProfile(id, data) {
    const fields = [];
    const values = [];
    let paramIndex = 1;

    if (data.name !== undefined) {
      fields.push(`name = $${paramIndex++}`);
      values.push(data.name);
    }
    if (data.avatar_url !== undefined) {
      fields.push(`avatar_url = $${paramIndex++}`);
      values.push(data.avatar_url);
    }

    if (fields.length === 0) return this.findById(id);

    fields.push(`updated_at = NOW()`);
    values.push(id);

    const result = await db.query(
      `UPDATE users SET ${fields.join(', ')} WHERE id = $${paramIndex}
       RETURNING id, name, email, role, avatar_url, created_at, updated_at`,
      values
    );
    return result.rows[0] || null;
  },
};

module.exports = UserModel;
