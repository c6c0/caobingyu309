/*
 * 姓名：曹炳宇 | 学号：24002120309 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
 * 说明：订单路由
 */
const express = require('express');
const cby_order_controller = require('../controllers/cby_order_controller');
const { cby_require_admin } = require('../middlewares/cby_admin_auth');

const cby_router = express.Router();

cby_router.get('/orders', cby_order_controller.cby_get_orders);
cby_router.post('/orders', cby_order_controller.cby_create_order);
cby_router.delete('/orders/:id', cby_require_admin, cby_order_controller.cby_delete_order);

module.exports = cby_router;
