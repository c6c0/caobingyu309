/*
 * 姓名：曹炳宇 | 学号：24002120309 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
 * 说明：用户数据访问层
 */
const cby_db = require('../config/cby_db');

async function cby_find_all_users() {
  const [cby_rows] = await cby_db.query(
    'SELECT cby_id, cby_account, cby_nickname, cby_phone, cby_level, cby_created_at FROM cby_users ORDER BY cby_id ASC'
  );
  return cby_rows;
}

async function cby_find_user_by_account(cby_account) {
  const [cby_rows] = await cby_db.query(
    'SELECT cby_id, cby_account, cby_password, cby_nickname, cby_phone, cby_level, cby_created_at FROM cby_users WHERE cby_account = ?',
    [cby_account]
  );
  return cby_rows[0] || null;
}

async function cby_find_user_by_id(cby_id) {
  const [cby_rows] = await cby_db.query(
    'SELECT cby_id, cby_account, cby_nickname, cby_phone, cby_level, cby_created_at FROM cby_users WHERE cby_id = ?',
    [cby_id]
  );
  return cby_rows[0] || null;
}

async function cby_create_user(cby_user) {
  const [cby_result] = await cby_db.query(
    'INSERT INTO cby_users (cby_account, cby_password, cby_nickname, cby_phone, cby_level) VALUES (?, ?, ?, ?, ?)',
    [cby_user.cby_account, cby_user.cby_password, cby_user.cby_nickname, cby_user.cby_phone, cby_user.cby_level]
  );
  return cby_find_user_by_id(cby_result.insertId);
}

async function cby_delete_user(cby_id) {
  const [cby_result] = await cby_db.query('DELETE FROM cby_users WHERE cby_id = ?', [cby_id]);
  return cby_result.affectedRows > 0;
}

async function cby_update_user_password(cby_id, cby_password) {
  const [cby_result] = await cby_db.query(
    'UPDATE cby_users SET cby_password = ? WHERE cby_id = ?',
    [cby_password, cby_id]
  );
  return cby_result.affectedRows > 0;
}

module.exports = {
  cby_find_all_users,
  cby_find_user_by_account,
  cby_find_user_by_id,
  cby_create_user,
  cby_delete_user,
  cby_update_user_password
};
