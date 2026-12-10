/*
 * 姓名：曹炳宇 | 学号：24002120309 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
 * 说明：健康检查路由
 */
const express = require('express');
const cby_health_controller = require('../controllers/cby_health_controller');

const cby_router = express.Router();

cby_router.get('/health', cby_health_controller.cby_health_check);

module.exports = cby_router;
