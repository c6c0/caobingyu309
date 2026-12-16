/*
 * 姓名：曹炳宇 | 学号：24002120309 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
 * 说明：航班路由
 */
const express = require('express');
const cby_flight_controller = require('../controllers/cby_flight_controller');
const { cby_require_admin } = require('../middlewares/cby_admin_auth');

const cby_router = express.Router();

cby_router.get('/flights', cby_flight_controller.cby_get_flights);
cby_router.get('/flights/:id', cby_flight_controller.cby_get_flight_detail);
cby_router.post('/flights', cby_require_admin, cby_flight_controller.cby_create_flight);
cby_router.delete('/flights/:id', cby_require_admin, cby_flight_controller.cby_delete_flight);

module.exports = cby_router;
