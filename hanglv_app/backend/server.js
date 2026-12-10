/*
 * 姓名：曹炳宇 | 学号：24002120309 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
 * 说明：服务入口，统一响应格式 { code, msg, data }
 */
const path = require('path');
const express = require('express');
const cors = require('cors');

require('dotenv').config({ path: path.join(__dirname, '.env') });

const cby_user_routes = require('./routes/cby_user_routes');
const cby_flight_routes = require('./routes/cby_flight_routes');
const cby_train_routes = require('./routes/cby_train_routes');
const cby_order_routes = require('./routes/cby_order_routes');
const cby_health_routes = require('./routes/cby_health_routes');
const cby_kb_routes = require('./routes/cby_kb_routes');
const cby_dashboard_routes = require('./routes/cby_dashboard_routes');

const cby_app = express();
const cby_port = Number(process.env.PORT) || 8309;

cby_app.use(cors());
cby_app.use(express.json({ limit: '1mb' }));
cby_app.use(express.static(path.join(__dirname, '../frontend')));

cby_app.use('/api', cby_user_routes);
cby_app.use('/api', cby_flight_routes);
cby_app.use('/api', cby_train_routes);
cby_app.use('/api', cby_order_routes);
cby_app.use('/api', cby_health_routes);
cby_app.use('/api', cby_kb_routes);
cby_app.use('/api', cby_dashboard_routes);

cby_app.use((req, res) => {
  res.status(404).json({ code: 1, msg: '接口或页面不存在', data: null });
});

cby_app.use((cby_err, req, res, next) => {
  console.error('[cby_backend] 服务异常：', cby_err);
  res.status(500).json({ code: 1, msg: cby_err.message || '服务器内部错误', data: null });
});

cby_app.listen(cby_port, () => {
  console.log('航旅后端服务已启动：http://127.0.0.1:' + cby_port);
});
