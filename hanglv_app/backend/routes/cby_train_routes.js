/*
 * 姓名：曹炳宇 | 学号：24002120309 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
 * 说明：火车路由
 */
const express = require('express');
const cby_train_controller = require('../controllers/cby_train_controller');
const { cby_require_admin } = require('../middlewares/cby_admin_auth');

const cby_router = express.Router();

cby_router.get('/trains', cby_train_controller.cby_get_trains);
cby_router.post('/trains', cby_require_admin, cby_train_controller.cby_create_train);
cby_router.delete('/trains/:id', cby_require_admin, cby_train_controller.cby_delete_train);

module.exports = cby_router;
