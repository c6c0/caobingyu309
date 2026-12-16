/*
 * 姓名：曹炳宇 | 学号：24002120309 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
 * 说明：用户与登录路由
 */
const express = require('express');
const cby_user_controller = require('../controllers/cby_user_controller');
const { cby_require_admin } = require('../middlewares/cby_admin_auth');

const cby_router = express.Router();

cby_router.get('/users', cby_user_controller.cby_get_users);
cby_router.post('/login', cby_user_controller.cby_login);
cby_router.post('/users', cby_require_admin, cby_user_controller.cby_create_user);
cby_router.post('/users/reset-password', cby_user_controller.cby_reset_password);
cby_router.delete('/users/:id', cby_require_admin, cby_user_controller.cby_delete_user);

module.exports = cby_router;
