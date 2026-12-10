/*
 * 姓名：曹炳宇 | 学号：24002120309 | 时间：2026-12-09 | 大模型：Kimi-K3.1-Pro
 * 说明：后台仪表盘统计数据访问层
 */
const cby_db = require('../config/cby_db');

async function cby_get_summary() {
  const [cby_users] = await cby_db.query('SELECT COUNT(*) AS total FROM cby_users');
  const [cby_flights] = await cby_db.query('SELECT COUNT(*) AS total FROM cby_flights');
  const [cby_trains] = await cby_db.query('SELECT COUNT(*) AS total FROM cby_trains');
  const [cby_orders] = await cby_db.query('SELECT COUNT(*) AS total, COALESCE(SUM(cby_amount), 0) AS revenue FROM cby_orders');
  const [cby_today] = await cby_db.query(
    'SELECT COUNT(*) AS total, COALESCE(SUM(cby_amount), 0) AS revenue FROM cby_orders WHERE DATE(cby_created_at) = CURDATE()'
  );

  return {
    user_total: cby_users[0].total,
    flight_total: cby_flights[0].total,
    train_total: cby_trains[0].total,
    order_total: cby_orders[0].total,
    order_revenue: Number(cby_orders[0].revenue),
    today_orders: cby_today[0].total,
    today_revenue: Number(cby_today[0].revenue)
  };
}

async function cby_get_order_trend(days) {
  const cby_days = Number.isInteger(days) && days > 0 ? days : 7;
  const [cby_rows] = await cby_db.query(
    `SELECT DATE(cby_created_at) AS date, COUNT(*) AS count, COALESCE(SUM(cby_amount), 0) AS revenue
     FROM cby_orders
     WHERE cby_created_at >= DATE_SUB(CURDATE(), INTERVAL ? DAY)
     GROUP BY DATE(cby_created_at)
     ORDER BY date ASC`,
    [cby_days - 1]
  );

  const cby_result = [];
  for (let i = cby_days - 1; i >= 0; i--) {
    const cby_date = new Date();
    cby_date.setDate(cby_date.getDate() - i);
    const cby_key = cby_date.toISOString().slice(0, 10);
    const cby_row = cby_rows.find(function (r) { return r.date === cby_key; });
    cby_result.push({
      date: cby_key,
      label: (cby_date.getMonth() + 1) + '/' + cby_date.getDate(),
      count: cby_row ? cby_row.count : 0,
      revenue: cby_row ? Number(cby_row.revenue) : 0
    });
  }
  return cby_result;
}

async function cby_get_order_status() {
  const [cby_rows] = await cby_db.query(
    'SELECT cby_status AS status, COUNT(*) AS count FROM cby_orders GROUP BY cby_status'
  );
  return cby_rows;
}

async function cby_get_flight_status() {
  const [cby_rows] = await cby_db.query(
    'SELECT cby_status AS status, COUNT(*) AS count FROM cby_flights GROUP BY cby_status'
  );
  return cby_rows;
}

async function cby_get_recent_orders(limit) {
  const cby_limit = Number.isInteger(limit) && limit > 0 ? limit : 8;
  const [cby_rows] = await cby_db.query(
    `SELECT o.cby_id, o.cby_user_id, u.cby_nickname, o.cby_type, o.cby_title,
            o.cby_passenger, o.cby_amount, o.cby_status, o.cby_created_at
     FROM cby_orders o
     LEFT JOIN cby_users u ON o.cby_user_id = u.cby_id
     ORDER BY o.cby_created_at DESC
     LIMIT ?`,
    [cby_limit]
  );
  return cby_rows;
}

async function cby_get_top_routes(limit) {
  const cby_limit = Number.isInteger(limit) && limit > 0 ? limit : 5;
  const [cby_rows] = await cby_db.query(
    `SELECT cby_title, COUNT(*) AS count, COALESCE(SUM(cby_amount), 0) AS revenue
     FROM cby_orders
     GROUP BY cby_title
     ORDER BY count DESC, revenue DESC
     LIMIT ?`,
    [cby_limit]
  );
  return cby_rows;
}

module.exports = {
  cby_get_summary,
  cby_get_order_trend,
  cby_get_order_status,
  cby_get_flight_status,
  cby_get_recent_orders,
  cby_get_top_routes
};
