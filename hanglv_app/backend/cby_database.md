<!-- 姓名：曹炳宇 | 学号：24002120309 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash -->

# 数据库设计与重建记录（cby_hanglv）

- 数据库：`cby_hanglv`，字符集 `utf8mb4`，排序规则 `utf8mb4_general_ci`
- 表：`cby_users`（10 条）、`cby_flights`（10 条）、`cby_trains`（10 条）、`cby_orders`（12 条）
- 连接凭据只存放在 `backend/.env`，本文件不含任何账号密码

## 一、重建步骤

把下面“二、完整 SQL”的内容保存为 `cby_init.sql`，在 `backend` 目录执行：

```
mysql -u root -p --default-character-set=utf8mb4 -e "source cby_init.sql"
```

脚本自带 `DROP DATABASE IF EXISTS`，可重复执行，执行后即得到全部表与测试数据。

## 二、完整 SQL（按执行顺序）

```sql
SET NAMES utf8mb4;

DROP DATABASE IF EXISTS cby_hanglv;
CREATE DATABASE cby_hanglv DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE cby_hanglv;

CREATE TABLE cby_users (
  cby_id INT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '用户ID',
  cby_account VARCHAR(50) NOT NULL COMMENT '登录账号',
  cby_password VARCHAR(100) NOT NULL COMMENT '登录密码',
  cby_nickname VARCHAR(50) NOT NULL COMMENT '用户昵称',
  cby_phone VARCHAR(20) DEFAULT NULL COMMENT '手机号',
  cby_level VARCHAR(20) DEFAULT '普通会员' COMMENT '会员等级',
  cby_created_at DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '注册时间',
  PRIMARY KEY (cby_id),
  UNIQUE KEY uk_cby_account (cby_account)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='航旅用户表';

CREATE TABLE cby_flights (
  cby_id INT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '航班ID',
  cby_flight_no VARCHAR(20) NOT NULL COMMENT '航班号',
  cby_airline VARCHAR(50) NOT NULL COMMENT '航空公司',
  cby_dep_city VARCHAR(30) NOT NULL COMMENT '出发城市',
  cby_arr_city VARCHAR(30) NOT NULL COMMENT '到达城市',
  cby_dep_airport VARCHAR(50) NOT NULL COMMENT '出发机场',
  cby_arr_airport VARCHAR(50) NOT NULL COMMENT '到达机场',
  cby_dep_time DATETIME NOT NULL COMMENT '起飞时间',
  cby_arr_time DATETIME NOT NULL COMMENT '到达时间',
  cby_status VARCHAR(20) DEFAULT '计划' COMMENT '航班状态',
  cby_price DECIMAL(10,2) DEFAULT 0.00 COMMENT '票价',
  cby_ontime_rate DECIMAL(5,2) DEFAULT 0.00 COMMENT '准点率(%)',
  PRIMARY KEY (cby_id),
  KEY idx_cby_dep_city (cby_dep_city),
  KEY idx_cby_status (cby_status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='航班动态表';

CREATE TABLE cby_trains (
  cby_id INT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '车次ID',
  cby_train_no VARCHAR(20) NOT NULL COMMENT '车次号',
  cby_dep_city VARCHAR(30) NOT NULL COMMENT '出发城市',
  cby_arr_city VARCHAR(30) NOT NULL COMMENT '到达城市',
  cby_dep_station VARCHAR(50) NOT NULL COMMENT '出发车站',
  cby_arr_station VARCHAR(50) NOT NULL COMMENT '到达车站',
  cby_dep_time DATETIME NOT NULL COMMENT '发车时间',
  cby_arr_time DATETIME NOT NULL COMMENT '到达时间',
  cby_duration VARCHAR(20) NOT NULL COMMENT '历时',
  cby_seat_type VARCHAR(30) DEFAULT '二等座' COMMENT '席别',
  cby_price DECIMAL(10,2) DEFAULT 0.00 COMMENT '票价',
  cby_status VARCHAR(20) DEFAULT '正常' COMMENT '列车状态',
  PRIMARY KEY (cby_id),
  KEY idx_cby_train_no (cby_train_no)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='火车动态表';

CREATE TABLE cby_orders (
  cby_id INT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '订单ID',
  cby_user_id INT UNSIGNED NOT NULL COMMENT '下单用户ID',
  cby_type VARCHAR(10) NOT NULL COMMENT '订单类型：flight/train',
  cby_ref_id INT UNSIGNED NOT NULL COMMENT '航班或车次ID',
  cby_title VARCHAR(100) NOT NULL COMMENT '订单标题',
  cby_passenger VARCHAR(50) NOT NULL COMMENT '乘机/乘车人',
  cby_id_card VARCHAR(30) NOT NULL COMMENT '证件号码',
  cby_amount DECIMAL(10,2) NOT NULL COMMENT '订单金额',
  cby_status VARCHAR(20) DEFAULT '待支付' COMMENT '订单状态',
  cby_created_at DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '下单时间',
  PRIMARY KEY (cby_id),
  KEY idx_cby_user_id (cby_user_id),
  KEY idx_cby_type_ref (cby_type, cby_ref_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='订单表';

INSERT INTO cby_users (cby_id, cby_account, cby_password, cby_nickname, cby_phone, cby_level, cby_created_at) VALUES
(1, 'caobingyu', '123456', '曹炳宇', '13800138001', '白金会员', '2025-09-01 09:12:00'),
(2, 'limingxuan', '123456', '李明轩', '13800138002', '黄金会员', '2025-09-15 10:25:00'),
(3, 'wangsiya', '123456', '王思雅', '13800138003', '白银会员', '2025-10-03 14:08:00'),
(4, 'zhanghaoran', '123456', '张浩然', '13800138004', '普通会员', '2025-10-21 16:40:00'),
(5, 'chenyutong', '123456', '陈雨桐', '13800138005', '黄金会员', '2025-11-02 08:55:00'),
(6, 'liuzihan', '123456', '刘子涵', '13800138006', '普通会员', '2025-11-11 20:31:00'),
(7, 'zhaoyiming', '123456', '赵一鸣', '13800138007', '白银会员', '2025-11-19 11:17:00'),
(8, 'sunjiayi', '123456', '孙嘉怡', '13800138008', '普通会员', '2025-11-25 15:46:00'),
(9, 'zhouwenbo', '123456', '周文博', '13800138009', '黄金会员', '2025-11-28 09:03:00'),
(10, 'wuqianxue', '123456', '吴倩雪', '13800138010', '普通会员', '2025-12-01 13:22:00');

INSERT INTO cby_flights (cby_id, cby_flight_no, cby_airline, cby_dep_city, cby_arr_city, cby_dep_airport, cby_arr_airport, cby_dep_time, cby_arr_time, cby_status, cby_price, cby_ontime_rate) VALUES
(1, 'CA1831', '中国国际航空', '北京', '上海', '首都国际机场T3', '虹桥国际机场T2', '2026-12-04 08:00:00', '2026-12-04 10:20:00', '已到达', 1280.00, 92.50),
(2, 'MU5102', '中国东方航空', '上海', '北京', '虹桥国际机场T2', '首都国际机场T2', '2026-12-04 09:15:00', '2026-12-04 11:40:00', '飞行中', 1350.00, 88.60),
(3, 'CZ3902', '中国南方航空', '广州', '北京', '白云国际机场T2', '大兴国际机场', '2026-12-04 10:05:00', '2026-12-04 13:20:00', '延误', 1560.00, 79.30),
(4, 'HU7605', '海南航空', '深圳', '北京', '宝安国际机场T3', '首都国际机场T1', '2026-12-04 13:30:00', '2026-12-04 16:45:00', '计划', 1420.00, 85.10),
(5, '3U8882', '四川航空', '成都', '上海', '天府国际机场T1', '浦东国际机场T1', '2026-12-04 14:20:00', '2026-12-04 17:10:00', '计划', 1180.00, 90.20),
(6, 'ZH9501', '深圳航空', '深圳', '成都', '宝安国际机场T3', '天府国际机场T1', '2026-12-04 16:00:00', '2026-12-04 18:35:00', '已到达', 980.00, 91.30),
(7, 'MF8102', '厦门航空', '厦门', '北京', '高崎国际机场T3', '大兴国际机场', '2026-12-04 18:15:00', '2026-12-04 21:30:00', '计划', 1320.00, 87.40),
(8, 'CA4501', '中国国际航空', '重庆', '广州', '江北国际机场T3', '白云国际机场T1', '2026-12-04 19:40:00', '2026-12-04 21:55:00', '取消', 860.00, 62.80),
(9, '9C8921', '春秋航空', '上海', '三亚', '浦东国际机场T2', '凤凰国际机场', '2026-12-04 20:30:00', '2026-12-04 23:50:00', '计划', 720.00, 83.10),
(10, 'MU2331', '中国东方航空', '西安', '上海', '咸阳国际机场T3', '虹桥国际机场T2', '2026-12-04 07:20:00', '2026-12-04 09:45:00', '已到达', 1090.00, 89.70);

INSERT INTO cby_trains (cby_id, cby_train_no, cby_dep_city, cby_arr_city, cby_dep_station, cby_arr_station, cby_dep_time, cby_arr_time, cby_duration, cby_seat_type, cby_price, cby_status) VALUES
(1, 'G1', '北京', '上海', '北京南站', '上海虹桥站', '2026-12-04 07:00:00', '2026-12-04 11:29:00', '4小时29分', '商务座', 1748.00, '正常'),
(2, 'G7', '北京', '上海', '北京南站', '上海虹桥站', '2026-12-04 09:00:00', '2026-12-04 13:35:00', '4小时35分', '二等座', 626.00, '正常'),
(3, 'D313', '北京', '南京', '北京南站', '南京南站', '2026-12-04 19:30:00', '2026-12-04 23:45:00', '4小时15分', '一等座', 420.50, '晚点'),
(4, 'G85', '上海', '广州', '上海虹桥站', '广州南站', '2026-12-04 08:00:00', '2026-12-04 15:10:00', '7小时10分', '二等座', 793.00, '正常'),
(5, 'G2', '上海', '北京', '上海虹桥站', '北京南站', '2026-12-04 09:00:00', '2026-12-04 13:26:00', '4小时26分', '商务座', 1748.00, '正常'),
(6, 'K1156', '成都', '西安', '成都站', '西安站', '2026-12-04 14:20:00', '2026-12-04 22:40:00', '8小时20分', '硬卧', 176.00, '正常'),
(7, 'G508', '武汉', '北京', '武汉站', '北京西站', '2026-12-04 10:15:00', '2026-12-04 14:30:00', '4小时15分', '二等座', 521.00, '正常'),
(8, 'D2281', '深圳', '厦门', '深圳北站', '厦门北站', '2026-12-04 11:40:00', '2026-12-04 15:05:00', '3小时25分', '二等座', 196.50, '晚点'),
(9, 'Z19', '西安', '北京', '西安站', '北京西站', '2026-12-04 20:40:00', '2026-12-05 08:25:00', '11小时45分', '软卧', 428.00, '正常'),
(10, 'C7706', '广州', '珠海', '广州南站', '珠海站', '2026-12-04 09:30:00', '2026-12-04 10:22:00', '52分', '二等座', 70.00, '正常');

INSERT INTO cby_orders (cby_id, cby_user_id, cby_type, cby_ref_id, cby_title, cby_passenger, cby_id_card, cby_amount, cby_status, cby_created_at) VALUES
(1, 1, 'flight', 1, '北京 → 上海 CA1831', '曹炳宇', '110101199801013456', 1280.00, '已支付', '2026-11-20 10:12:00'),
(2, 2, 'flight', 2, '上海 → 北京 MU5102', '李明轩', '310104199905124321', 1350.00, '已完成', '2026-11-21 14:35:00'),
(3, 3, 'train', 1, '北京南 → 上海虹桥 G1', '王思雅', '110105200003081234', 1748.00, '已支付', '2026-11-22 09:08:00'),
(4, 4, 'flight', 4, '深圳 → 北京 HU7605', '张浩然', '440304199711203456', 1420.00, '待支付', '2026-11-23 16:50:00'),
(5, 5, 'train', 4, '上海虹桥 → 广州南 G85', '陈雨桐', '440106200104156789', 793.00, '已完成', '2026-11-24 11:26:00'),
(6, 6, 'flight', 6, '深圳 → 成都 ZH9501', '刘子涵', '440305199808078765', 980.00, '已取消', '2026-11-25 20:03:00'),
(7, 7, 'train', 8, '深圳北 → 厦门北 D2281', '赵一鸣', '350203199610101122', 196.50, '已支付', '2026-11-27 08:41:00'),
(8, 8, 'flight', 9, '上海 → 三亚 9C8921', '孙嘉怡', '460200200205203344', 720.00, '待支付', '2026-11-28 19:15:00'),
(9, 1, 'train', 2, '北京南 → 上海虹桥 G7', '曹炳宇', '110101199801013456', 626.00, '已完成', '2026-11-29 13:07:00'),
(10, 2, 'flight', 10, '西安 → 上海 MU2331', '李明轩', '310104199905124321', 1090.00, '已支付', '2026-12-01 07:52:00'),
(11, 9, 'train', 5, '上海虹桥 → 北京南 G2', '周文博', '110108199509159876', 1748.00, '已支付', '2026-12-02 15:30:00'),
(12, 10, 'train', 10, '广州南 → 珠海 C7706', '吴倩雪', '440104200207074567', 70.00, '待支付', '2026-12-03 09:45:00');
```

## 三、本次执行记录（2026-12-04）

| 操作 | 内容 | 结果 |
| --- | --- | --- |
| 建库 | `CREATE DATABASE cby_hanglv`（utf8mb4） | 成功 |
| 建表 | cby_users / cby_flights / cby_trains / cby_orders | 4 张表创建成功 |
| 插入 | cby_users 10 条、cby_flights 10 条、cby_trains 10 条、cby_orders 12 条 | 成功，中文数据核对无误 |

## 四、追加测试数据（2026-12-09）

为后台仪表盘“近7日订单趋势”补充近期订单数据：

```sql
USE cby_hanglv;

INSERT INTO cby_orders (cby_user_id, cby_type, cby_ref_id, cby_title, cby_passenger, cby_id_card, cby_amount, cby_status, cby_created_at) VALUES
(3, 'flight', 3, '广州 → 北京 CZ3902', '王思雅', '110105200003081234', 1560.00, '已支付', '2026-12-04 08:30:00'),
(4, 'train', 7, '武汉 → 北京西 G508', '张浩然', '440304199711203456', 521.00, '已完成', '2026-12-04 10:15:00'),
(5, 'flight', 5, '成都 → 上海 3U8882', '陈雨桐', '440106200104156789', 1180.00, '已支付', '2026-12-04 14:20:00'),
(6, 'train', 3, '北京南 → 南京南 D313', '刘子涵', '440305199808078765', 420.50, '待支付', '2026-12-05 09:12:00'),
(7, 'flight', 7, '厦门 → 北京 MF8102', '赵一鸣', '350203199610101122', 1320.00, '已支付', '2026-12-05 16:45:00'),
(8, 'train', 6, '成都 → 西安 K1156', '孙嘉怡', '460200200205203344', 176.00, '已完成', '2026-12-06 07:30:00'),
(9, 'flight', 8, '重庆 → 广州 CA4501', '周文博', '110108199509159876', 860.00, '已取消', '2026-12-06 11:20:00'),
(10, 'train', 9, '西安 → 北京西 Z19', '吴倩雪', '440104200207074567', 428.00, '已支付', '2026-12-06 18:50:00'),
(1, 'flight', 10, '西安 → 上海 MU2331', '曹炳宇', '110101199801013456', 1090.00, '已完成', '2026-12-06 20:10:00'),
(2, 'train', 1, '北京南 → 上海虹桥 G1', '李明轩', '310104199905124321', 1748.00, '已支付', '2026-12-07 08:05:00'),
(3, 'flight', 1, '北京 → 上海 CA1831', '王思雅', '110105200003081234', 1280.00, '已支付', '2026-12-07 13:40:00'),
(4, 'train', 2, '北京南 → 上海虹桥 G7', '张浩然', '440304199711203456', 626.00, '已完成', '2026-12-07 17:25:00'),
(5, 'flight', 4, '深圳 → 北京 HU7605', '陈雨桐', '440106200104156789', 1420.00, '已支付', '2026-12-08 09:55:00'),
(6, 'train', 5, '上海虹桥 → 北京南 G2', '刘子涵', '440305199808078765', 1748.00, '已完成', '2026-12-08 15:30:00'),
(7, 'flight', 2, '上海 → 北京 MU5102', '赵一鸣', '350203199610101122', 1350.00, '已支付', '2026-12-09 08:20:00'),
(8, 'train', 8, '深圳北 → 厦门北 D2281', '孙嘉怡', '460200200205203344', 196.50, '待支付', '2026-12-09 12:10:00');
```

| 操作 | 内容 | 结果 |
| --- | --- | --- |
| 追加订单 | cby_orders 新增 16 条近期订单（2026-12-04 至 2026-12-09） | 成功，订单总数变为 28 条 |

## 五、后台录入登录账号（2026-12-10）

在后台管理“用户管理”中录入 4 个可登录账号（`cby_created_at` 使用表默认值）：

```sql
USE cby_hanglv;

INSERT INTO cby_users (cby_account, cby_password, cby_nickname, cby_phone, cby_level) VALUES
('zhangyuxin', 'Zy2024@hanglv', '张雨欣', '13900139001', '白银会员'),
('liuhaoran', 'Lhr2024@hanglv', '刘浩然', '13900139002', '普通会员'),
('chenjiayi', 'Cjy2024@hanglv', '陈嘉怡', '13900139003', '黄金会员'),
('yangzimo', 'Yzm2024@hanglv', '杨子墨', '13900139004', '普通会员');
```

| 操作 | 内容 | 结果 |
| --- | --- | --- |
| 插入用户 | cby_users 新增 4 条账号（ID 13-16），各账号均已验证可登录 | 成功，用户总数变为 14 条 |
| 临时验证 | 注册验证账号 `cby_test_reg` 已删除，未保留测试数据 | 成功 |

## 六、后台管理扩充业务数据（2026-12-10）

新增 6 条航班、6 条火车、5 个用户、12 条订单。注意 `cby_flights`、`cby_trains` 的 ID 11 为历史测试记录（已删除）留下的空档，本次新增记录实际 ID 为 12-17，因此订单 `cby_ref_id` 按 12-17 关联。

```sql
USE cby_hanglv;

INSERT INTO cby_flights (cby_flight_no, cby_airline, cby_dep_city, cby_arr_city, cby_dep_airport, cby_arr_airport, cby_dep_time, cby_arr_time, cby_status, cby_price, cby_ontime_rate) VALUES
('CA1875', '中国国际航空', '北京', '成都', '首都国际机场T3', '天府国际机场T2', '2026-12-11 08:15:00', '2026-12-11 11:25:00', '计划', 1680.00, 92.40),
('MU5678', '中国东方航空', '上海', '广州', '虹桥国际机场T2', '白云国际机场T1', '2026-12-12 10:40:00', '2026-12-12 13:15:00', '计划', 1180.00, 88.60),
('CZ3315', '中国南方航空', '广州', '昆明', '白云国际机场T2', '长水国际机场', '2026-12-13 14:20:00', '2026-12-13 16:45:00', '计划', 860.00, 90.20),
('HU7802', '海南航空', '海口', '北京', '美兰国际机场T2', '首都国际机场T2', '2026-12-14 18:05:00', '2026-12-14 21:40:00', '计划', 1490.00, 86.50),
('ZH9843', '深圳航空', '深圳', '杭州', '宝安国际机场T3', '萧山国际机场T3', '2026-12-15 07:50:00', '2026-12-15 10:05:00', '计划', 930.00, 91.80),
('3U8633', '四川航空', '成都', '拉萨', '天府国际机场T1', '贡嘎国际机场', '2026-12-16 09:30:00', '2026-12-16 11:55:00', '计划', 1270.00, 87.30);

INSERT INTO cby_trains (cby_train_no, cby_dep_city, cby_arr_city, cby_dep_station, cby_arr_station, cby_dep_time, cby_arr_time, cby_duration, cby_seat_type, cby_price, cby_status) VALUES
('G1023', '北京', '上海', '北京南站', '上海虹桥站', '2026-12-11 09:00:00', '2026-12-11 13:36:00', '4小时36分', '二等座', 553.00, '正常'),
('D3078', '上海', '武汉', '上海虹桥站', '汉口站', '2026-12-12 08:20:00', '2026-12-12 13:05:00', '4小时45分', '二等座', 318.00, '正常'),
('G6088', '广州', '长沙', '广州南站', '长沙南站', '2026-12-13 11:15:00', '2026-12-13 13:42:00', '2小时27分', '一等座', 415.00, '正常'),
('K1152', '成都', '西安', '成都站', '西安站', '2026-12-14 19:40:00', '2026-12-15 08:15:00', '12小时35分', '硬卧', 256.00, '正常'),
('G7331', '杭州', '宁波', '杭州东站', '宁波站', '2026-12-15 16:30:00', '2026-12-15 17:28:00', '58分', '二等座', 78.00, '正常'),
('D6206', '厦门', '深圳', '厦门北站', '深圳北站', '2026-12-16 12:10:00', '2026-12-16 16:32:00', '4小时22分', '二等座', 264.00, '正常');

INSERT INTO cby_users (cby_account, cby_password, cby_nickname, cby_phone, cby_level) VALUES
('wangxinyi', 'Wxy2025@hanglv', '王欣怡', '13800138017', '白银会员'),
('sunzhiyuan', 'Szy2025@hanglv', '孙志远', '13800138018', '黄金会员'),
('hejiahui', 'Hjh2025@hanglv', '何嘉慧', '13800138019', '普通会员'),
('tanmingze', 'Tmz2025@hanglv', '谭明泽', '13800138020', '普通会员'),
('xujingwen', 'Xjw2025@hanglv', '徐静雯', '13800138021', '白金会员');

INSERT INTO cby_orders (cby_user_id, cby_type, cby_ref_id, cby_title, cby_passenger, cby_id_card, cby_amount, cby_status, cby_created_at) VALUES
(2, 'flight', 12, '北京 → 成都 CA1875', '李明轩', '110101199203145512', 1680.00, '已支付', '2026-12-10 09:12:00'),
(3, 'train', 12, '北京南 → 上海虹桥 G1023', '王思雅', '310104199508223347', 553.00, '待支付', '2026-12-10 09:40:00'),
(5, 'flight', 13, '上海 → 广州 MU5678', '陈雨桐', '310110199611087726', 1180.00, '已支付', '2026-12-10 10:05:00'),
(13, 'train', 13, '上海虹桥 → 汉口 D3078', '张雨欣', '320102199901154428', 318.00, '已支付', '2026-12-10 10:22:00'),
(15, 'flight', 14, '广州 → 昆明 CZ3315', '陈嘉怡', '440106199707261123', 860.00, '待支付', '2026-12-10 10:48:00'),
(16, 'train', 14, '广州南 → 长沙南 G6088', '杨子墨', '430104199402189905', 415.00, '已完成', '2026-12-10 11:05:00'),
(17, 'flight', 15, '海口 → 北京 HU7802', '王欣怡', '460105199809302216', 1490.00, '已支付', '2026-12-10 11:30:00'),
(18, 'train', 15, '成都 → 西安 K1152', '孙志远', '510107199305126634', 256.00, '已取消', '2026-12-10 11:52:00'),
(19, 'flight', 16, '深圳 → 杭州 ZH9843', '何嘉慧', '440304200001082245', 930.00, '已支付', '2026-12-10 12:08:00'),
(20, 'train', 16, '杭州东 → 宁波 G7331', '谭明泽', '330106199510253318', 78.00, '待支付', '2026-12-10 12:26:00'),
(21, 'flight', 17, '成都 → 拉萨 3U8633', '徐静雯', '510105199712064429', 1270.00, '已支付', '2026-12-10 12:41:00'),
(1, 'train', 17, '厦门北 → 深圳北 D6206', '曹炳宇', '350203200005117731', 264.00, '已支付', '2026-12-10 12:55:00');
```

> 上述订单 `cby_ref_id` 已是修正后的最终值（初次导入时误按 11-16 关联，已执行 `UPDATE cby_orders SET cby_ref_id = cby_ref_id + 1 WHERE cby_id BETWEEN 31 AND 42;` 修正）。

| 操作 | 内容 | 结果 |
| --- | --- | --- |
| 插入航班 | cby_flights 新增 6 条（ID 12-17） | 成功，航班总数 16 条 |
| 插入火车 | cby_trains 新增 6 条（ID 12-17） | 成功，火车总数 16 条 |
| 插入用户 | cby_users 新增 5 个账号（ID 17-21），密码统一为 `Xxx2025@hanglv` 形式 | 成功，用户总数 19 条 |
| 插入订单 | cby_orders 新增 12 条（ID 31-42），覆盖 待支付/已支付/已完成/已取消 | 成功，订单总数 40 条 |
| 修正关联 | 12 条新订单 `cby_ref_id` 统一 +1，与航班/火车 ID 12-17 对应 | 成功，无孤立订单 |

## 七、新增演示登录账号 1/1（2026-12-10）

新增演示账号 `1`（密码 `1`），并为其补充 2 条行程订单，便于登录后直接查看行程页数据。

```sql
USE cby_hanglv;

INSERT INTO cby_users (cby_account, cby_password, cby_nickname, cby_phone, cby_level) VALUES
('1', '1', '演示用户', '13800138001', '普通会员');

INSERT INTO cby_orders (cby_user_id, cby_type, cby_ref_id, cby_title, cby_passenger, cby_id_card, cby_amount, cby_status) VALUES
(23, 'flight', 12, '北京 → 成都 CA1875', '演示用户', '210202200001011234', 1680.00, '已支付'),
(23, 'train', 14, '广州南 → 长沙南 G6088', '演示用户', '210202200001011234', 415.00, '已支付');
```

| 操作 | 内容 | 结果 |
| --- | --- | --- |
| 插入用户 | cby_users 新增账号 `1`（密码 `1`，昵称“演示用户”），ID 23 | 成功，用户总数 20 条 |
| 插入订单 | cby_orders 新增 2 条（ID 44-45，关联航班 12、火车 14） | 成功，订单总数 42 条 |

---

## 管理员账号设置（2026-12-16）

```sql
-- 将演示账号 1 设为管理员，仅管理员可修改后台业务数据
UPDATE cby_users SET cby_level = '管理员' WHERE cby_account = '1';
```
