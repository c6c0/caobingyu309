/*
 * 姓名：曹炳宇 | 学号：24002120309 | 时间：2026-12-09 | 大模型：Kimi-K3.1-Pro
 * 说明：后台仪表盘路由
 */
const express = require('express');
const cby_dashboard_controller = require('../controllers/cby_dashboard_controller');

const cby_router = express.Router();

cby_router.get('/admin/dashboard', cby_dashboard_controller.cby_get_dashboard);

module.exports = cby_router;
