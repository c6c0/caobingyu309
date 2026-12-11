/*
 * 姓名：曹炳宇 | 学号：24002120309 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
 * 说明：MySQL 连接池配置，凭据统一从 backend/.env 读取
 */
const path = require('path');
const mysql = require('mysql2');

require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const cby_pool = mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  charset: 'utf8mb4',
  dateStrings: true,
  /* MySQL 8 的 caching_sha2_password 首次认证需要获取服务端公钥，仅本机开发环境开启 */
  allowPublicKeyRetrieval: true
});

module.exports = cby_pool.promise();
