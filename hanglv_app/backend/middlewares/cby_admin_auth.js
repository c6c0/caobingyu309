/*
 * 姓名：曹炳宇 | 学号：24002120309 | 时间：2026-12-16 | 大模型：DeepSeek-V4.1-Flash
 * 说明：后台管理写操作的管理员权限校验中间件
 *       前端在请求头 X-Cby-Admin-Id 中携带登录用户 ID，后端按用户等级判定管理员
 */
const cby_user_model = require('../models/cby_user_model');

async function cby_require_admin(req, res, next) {
  try {
    const cby_id = Number(req.headers['x-cby-admin-id']);
    if (!Number.isInteger(cby_id) || cby_id <= 0) {
      return res.json({ code: 1, msg: '请先使用管理员账号登录后台', data: null });
    }

    const cby_user = await cby_user_model.cby_find_user_by_id(cby_id);
    if (!cby_user || cby_user.cby_level !== '管理员') {
      return res.json({ code: 1, msg: '无管理员权限，禁止修改数据', data: null });
    }

    req.cby_admin = cby_user;
    next();
  } catch (cby_err) {
    next(cby_err);
  }
}

module.exports = { cby_require_admin };
