/*
 * 姓名：曹炳宇 | 学号：24002120309 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
 * 说明：订单数据访问层
 */
const cby_db = require('../config/cby_db');

async function cby_find_orders(cby_user_id) {
  const cby_sql =
    'SELECT cby_id, cby_user_id, cby_type, cby_ref_id, cby_title, cby_passenger, cby_id_card, cby_amount, cby_status, cby_created_at FROM cby_orders';
  const cby_params = [];
  let cby_where = '';
  if (cby_user_id) {
    cby_where = ' WHERE cby_user_id = ?';
    cby_params.push(cby_user_id);
  }
  const [cby_rows] = await cby_db.query(cby_sql + cby_where + ' ORDER BY cby_created_at DESC', cby_params);
  return cby_rows;
}

async function cby_create_order(cby_order) {
  const [cby_result] = await cby_db.query(
    'INSERT INTO cby_orders (cby_user_id, cby_type, cby_ref_id, cby_title, cby_passenger, cby_id_card, cby_amount, cby_status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    [
      cby_order.cby_user_id,
      cby_order.cby_type,
      cby_order.cby_ref_id,
      cby_order.cby_title,
      cby_order.cby_passenger,
      cby_order.cby_id_card,
      cby_order.cby_amount,
      cby_order.cby_status
    ]
  );
  const [cby_rows] = await cby_db.query(
    'SELECT cby_id, cby_user_id, cby_type, cby_ref_id, cby_title, cby_passenger, cby_id_card, cby_amount, cby_status, cby_created_at FROM cby_orders WHERE cby_id = ?',
    [cby_result.insertId]
  );
  return cby_rows[0];
}

async function cby_delete_order(cby_id) {
  const [cby_result] = await cby_db.query('DELETE FROM cby_orders WHERE cby_id = ?', [cby_id]);
  return cby_result.affectedRows > 0;
}

module.exports = {
  cby_find_orders,
  cby_create_order,
  cby_delete_order
};
