/*
 * 姓名：曹炳宇 | 学号：24002120309 | 时间：2026-12-09 | 大模型：Kimi-K3.1-Pro
 * 说明：后台仪表盘控制器
 */
const cby_dashboard_model = require('../models/cby_dashboard_model');

async function cby_get_dashboard(req, res, next) {
  try {
    const cby_days = req.query.days ? Number(req.query.days) : 7;
    if (!Number.isInteger(cby_days) || cby_days < 1 || cby_days > 30) {
      return res.json({ code: 1, msg: '统计天数不合法', data: null });
    }

    const [cby_summary, cby_trend, cby_order_status, cby_flight_status, cby_recent_orders, cby_top_routes] = await Promise.all([
      cby_dashboard_model.cby_get_summary(),
      cby_dashboard_model.cby_get_order_trend(cby_days),
      cby_dashboard_model.cby_get_order_status(),
      cby_dashboard_model.cby_get_flight_status(),
      cby_dashboard_model.cby_get_recent_orders(8),
      cby_dashboard_model.cby_get_top_routes(5)
    ]);

    res.json({
      code: 0,
      msg: '获取仪表盘数据成功',
      data: {
        summary: cby_summary,
        trend: cby_trend,
        order_status: cby_order_status,
        flight_status: cby_flight_status,
        recent_orders: cby_recent_orders,
        top_routes: cby_top_routes
      }
    });
  } catch (cby_err) {
    next(cby_err);
  }
}

module.exports = {
  cby_get_dashboard
};
