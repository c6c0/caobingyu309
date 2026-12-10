/*
 * 姓名：曹炳宇 | 学号：24002120309 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
 * 说明：健康检查控制器
 */
const cby_db = require('../config/cby_db');

async function cby_health_check(req, res, next) {
  try {
    await cby_db.query('SELECT 1');
    res.json({
      code: 0,
      msg: '服务运行正常',
      data: { service: 'cby_hanglv_backend', database: 'connected', time: new Date().toISOString() }
    });
  } catch (cby_err) {
    next(cby_err);
  }
}

module.exports = {
  cby_health_check
};
