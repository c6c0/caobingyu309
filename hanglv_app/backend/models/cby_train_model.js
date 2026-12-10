/*
 * 姓名：曹炳宇 | 学号：24002120309 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
 * 说明：火车数据访问层
 */
const cby_db = require('../config/cby_db');

async function cby_find_trains() {
  const [cby_rows] = await cby_db.query(
    'SELECT cby_id, cby_train_no, cby_dep_city, cby_arr_city, cby_dep_station, cby_arr_station, ' +
      'cby_dep_time, cby_arr_time, cby_duration, cby_seat_type, cby_price, cby_status FROM cby_trains ORDER BY cby_dep_time ASC'
  );
  return cby_rows;
}

async function cby_find_train_by_id(cby_id) {
  const [cby_rows] = await cby_db.query(
    'SELECT cby_id, cby_train_no, cby_dep_city, cby_arr_city, cby_dep_station, cby_arr_station, ' +
      'cby_dep_time, cby_arr_time, cby_duration, cby_seat_type, cby_price, cby_status FROM cby_trains WHERE cby_id = ?',
    [cby_id]
  );
  return cby_rows[0] || null;
}

async function cby_create_train(cby_train) {
  const [cby_result] = await cby_db.query(
    `INSERT INTO cby_trains (cby_train_no, cby_dep_city, cby_arr_city, cby_dep_station, cby_arr_station,
      cby_dep_time, cby_arr_time, cby_duration, cby_seat_type, cby_price, cby_status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      cby_train.cby_train_no, cby_train.cby_dep_city, cby_train.cby_arr_city,
      cby_train.cby_dep_station, cby_train.cby_arr_station, cby_train.cby_dep_time, cby_train.cby_arr_time,
      cby_train.cby_duration, cby_train.cby_seat_type, cby_train.cby_price, cby_train.cby_status
    ]
  );
  return cby_find_train_by_id(cby_result.insertId);
}

async function cby_delete_train(cby_id) {
  const [cby_result] = await cby_db.query('DELETE FROM cby_trains WHERE cby_id = ?', [cby_id]);
  return cby_result.affectedRows > 0;
}

module.exports = {
  cby_find_trains,
  cby_find_train_by_id,
  cby_create_train,
  cby_delete_train
};
