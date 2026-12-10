/*
 * 姓名：曹炳宇 | 学号：24002120309 | 时间：2026-12-05 | 大模型：DeepSeek-V4.1-Flash
 * 说明：智能客服知识库路由
 */
const express = require('express');
const cby_kb_controller = require('../controllers/cby_kb_controller');

const cby_router = express.Router();

cby_router.get('/kb/docs', cby_kb_controller.cby_get_docs);
cby_router.post('/kb/upload', cby_kb_controller.cby_upload_doc);
cby_router.delete('/kb/docs/:id', cby_kb_controller.cby_delete_doc);
cby_router.post('/kb/chat', cby_kb_controller.cby_chat);

module.exports = cby_router;
