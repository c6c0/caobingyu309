/*
 * 姓名：曹炳宇 | 学号：24002120309 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
 * 说明：航班数据访问层
 */
const cby_db = require('../config/cby_db');

async function cby_find_flights({ cby_status, cby_dep_city } = {}) {
  const cby_where = [];
  const cby_params = [];

  if (cby_status) {
    cby_where.push('cby_status = ?');
    cby_params.push(cby_status);
  }
  if (cby_dep_city) {
    cby_where.push('cby_dep_city = ?');
    cby_params.push(cby_dep_city);
  }

  const cby_sql =
    'SELECT cby_id, cby_flight_no, cby_airline, cby_dep_city, cby_arr_city, cby_dep_airport, cby_arr_airport, ' +
    'cby_dep_time, cby_arr_time, cby_status, cby_price, cby_ontime_rate FROM cby_flights' +
    (cby_where.length ? ' WHERE ' + cby_where.join(' AND ') : '') +
    ' ORDER BY cby_dep_time ASC';

  const [cby_rows] = await cby_db.query(cby_sql, cby_params);
  return cby_rows;
}

async function cby_find_flight_by_id(cby_id) {
  const [cby_rows] = await cby_db.query(
    'SELECT cby_id, cby_flight_no, cby_airline, cby_dep_city, cby_arr_city, cby_dep_airport, cby_arr_airport, ' +
      'cby_dep_time, cby_arr_time, cby_status, cby_price, cby_ontime_rate FROM cby_flights WHERE cby_id = ?',
    [cby_id]
  );
  return cby_rows[0] || null;
}

async function cby_create_flight(cby_flight) {
  const [cby_result] = await cby_db.query(
    `INSERT INTO cby_flights (cby_flight_no, cby_airline, cby_dep_city, cby_arr_city,
      cby_dep_airport, cby_arr_airport, cby_dep_time, cby_arr_time, cby_status, cby_price, cby_ontime_rate)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      cby_flight.cby_flight_no, cby_flight.cby_airline, cby_flight.cby_dep_city, cby_flight.cby_arr_city,
      cby_flight.cby_dep_airport, cby_flight.cby_arr_airport, cby_flight.cby_dep_time, cby_flight.cby_arr_time,
      cby_flight.cby_status, cby_flight.cby_price, cby_flight.cby_ontime_rate
    ]
  );
  return cby_find_flight_by_id(cby_result.insertId);
}

async function cby_delete_flight(cby_id) {
  const [cby_result] = await cby_db.query('DELETE FROM cby_flights WHERE cby_id = ?', [cby_id]);
  return cby_result.affectedRows > 0;
}

module.exports = {
  cby_find_flights,
  cby_find_flight_by_id,
  cby_create_flight,
  cby_delete_flight
};
