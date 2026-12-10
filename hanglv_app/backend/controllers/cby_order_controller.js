/*
 * 姓名：曹炳宇 | 学号：24002120309 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
 * 说明：订单控制器
 */
const cby_order_model = require('../models/cby_order_model');

async function cby_get_orders(req, res, next) {
  try {
    const cby_user_id = req.query.cby_user_id ? Number(req.query.cby_user_id) : null;
    if (cby_user_id !== null && (!Number.isInteger(cby_user_id) || cby_user_id <= 0)) {
      return res.json({ code: 1, msg: '用户ID不合法', data: null });
    }

    const cby_orders = await cby_order_model.cby_find_orders(cby_user_id);
    res.json({ code: 0, msg: '获取订单列表成功', data: { list: cby_orders, total: cby_orders.length } });
  } catch (cby_err) {
    next(cby_err);
  }
}

async function cby_create_order(req, res, next) {
  try {
    const cby_body = req.body || {};
    const cby_user_id = Number(cby_body.cby_user_id);
    const cby_ref_id = Number(cby_body.cby_ref_id);
    const cby_amount = Number(cby_body.cby_amount);

    if (!Number.isInteger(cby_user_id) || cby_user_id <= 0) {
      return res.json({ code: 1, msg: '用户ID不合法', data: null });
    }
    if (cby_body.cby_type !== 'flight' && cby_body.cby_type !== 'train') {
      return res.json({ code: 1, msg: '订单类型只能是 flight 或 train', data: null });
    }
    if (!Number.isInteger(cby_ref_id) || cby_ref_id <= 0) {
      return res.json({ code: 1, msg: '航班/车次ID不合法', data: null });
    }
    if (!cby_body.cby_title || !cby_body.cby_passenger || !cby_body.cby_id_card) {
      return res.json({ code: 1, msg: '订单标题、乘车人、证件号不能为空', data: null });
    }
    if (!Number.isFinite(cby_amount) || cby_amount <= 0) {
      return res.json({ code: 1, msg: '订单金额不合法', data: null });
    }

    const cby_order = await cby_order_model.cby_create_order({
      cby_user_id,
      cby_type: cby_body.cby_type,
      cby_ref_id,
      cby_title: String(cby_body.cby_title).trim(),
      cby_passenger: String(cby_body.cby_passenger).trim(),
      cby_id_card: String(cby_body.cby_id_card).trim(),
      cby_amount,
      cby_status: cby_body.cby_status || '待支付'
    });

    res.json({ code: 0, msg: '创建订单成功', data: cby_order });
  } catch (cby_err) {
    next(cby_err);
  }
}

async function cby_delete_order(req, res, next) {
  try {
    const cby_id = Number(req.params.id);
    if (!Number.isInteger(cby_id) || cby_id <= 0) {
      return res.json({ code: 1, msg: '订单ID不合法', data: null });
    }
    const cby_ok = await cby_order_model.cby_delete_order(cby_id);
    if (!cby_ok) {
      return res.json({ code: 1, msg: '订单不存在', data: null });
    }
    res.json({ code: 0, msg: '订单删除成功', data: { cby_id } });
  } catch (cby_err) {
    next(cby_err);
  }
}

module.exports = {
  cby_get_orders,
  cby_create_order,
  cby_delete_order
};
