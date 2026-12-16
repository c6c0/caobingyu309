<!-- 姓名：曹炳宇 | 学号：24002120309 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash -->

# 后端接口文档（cby_hanglv）

- 服务地址：`http://127.0.0.1:8309`，所有接口以 `/api/` 为前缀
- 统一响应：`{ "code": 0, "msg": "提示信息", "data": {...} }`，`code = 0` 成功，非 0 失败
- 服务端开启 CORS 全开放；`express.static` 托管 `frontend/`，可直接访问 `http://127.0.0.1:8309/index.html`
- 错误兜底：接口异常或路径不存在时返回 `{ "code": 1, "msg": "...", "data": null }`
- 数据库：MySQL `cby_hanglv`，凭据仅存于 `backend/.env`

| 接口 | 方法 | 修改时间 |
| --- | --- | --- |
| `/api/health` | GET | 2026-12-04 |
| `/api/users` | GET | 2026-12-04 |
| `/api/login` | POST | 2026-12-10 |
| `/api/flights` | GET | 2026-12-04 |
| `/api/flights/:id` | GET | 2026-12-04 |
| `/api/trains` | GET | 2026-12-04 |
| `/api/orders` | GET | 2026-12-04 |
| `/api/orders` | POST | 2026-12-04 |
| `/api/kb/upload` | POST | 2026-12-05 |
| `/api/kb/docs` | GET | 2026-12-05 |
| `/api/kb/docs/:id` | DELETE | 2026-12-05 |
| `/api/kb/chat` | POST | 2026-12-05 |
| `/api/admin/dashboard` | GET | 2026-12-09 |
| `/api/flights` | POST | 2026-12-09 |
| `/api/flights/:id` | DELETE | 2026-12-09 |
| `/api/trains` | POST | 2026-12-09 |
| `/api/trains/:id` | DELETE | 2026-12-09 |
| `/api/users` | POST | 2026-12-09 |
| `/api/users/:id` | DELETE | 2026-12-09 |
| `/api/orders/:id` | DELETE | 2026-12-09 |
| `/api/users/reset-password` | POST | 2026-12-10 |

---

## 1. 健康检查

- 路径：`/api/health`
- 方法：`GET`
- 请求参数：无
- 请求示例：`GET http://127.0.0.1:8309/api/health`
- 响应格式（含 JSON 示例）：

```json
{
  "code": 0,
  "msg": "服务运行正常",
  "data": {
    "service": "cby_hanglv_backend",
    "database": "connected",
    "time": "2026-12-04T06:30:00.000Z"
  }
}
```

- 修改时间：2026-12-04

---

## 2. 用户列表

- 路径：`/api/users`
- 方法：`GET`
- 请求参数：无（响应中不返回 `cby_password`）
- 请求示例：`GET http://127.0.0.1:8309/api/users`
- 响应格式（含 JSON 示例）：

```json
{
  "code": 0,
  "msg": "获取用户列表成功",
  "data": {
    "list": [
      {
        "cby_id": 1,
        "cby_account": "caobingyu",
        "cby_nickname": "曹炳宇",
        "cby_phone": "13800138001",
        "cby_level": "白金会员",
        "cby_created_at": "2025-09-01 09:12:00"
      }
    ],
    "total": 10
  }
}
```

- 修改时间：2026-12-04

---

## 3. 账号密码登录

- 路径：`/api/login`
- 方法：`POST`
- 请求参数（Body，`application/json`）：

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| account | string | 是 | 登录账号 |
| password | string | 是 | 登录密码 |

- 请求示例：

```json
{ "account": "caobingyu", "password": "123456" }
```

- 响应格式（成功，返回用户信息且不含密码）：

```json
{
  "code": 0,
  "msg": "登录成功",
  "data": {
    "cby_id": 1,
    "cby_account": "caobingyu",
    "cby_nickname": "曹炳宇",
    "cby_phone": "13800138001",
    "cby_level": "白金会员",
    "cby_created_at": "2025-09-01 09:12:00"
  }
}
```

- 响应格式（失败）：`{ "code": 1, "msg": "账号或密码错误", "data": null }`；账号或密码为空时 `msg` 为 `账号和密码不能为空`
- 修改时间：2026-12-04

---

## 4. 航班列表

- 路径：`/api/flights`
- 方法：`GET`
- 请求参数（Query，均可选）：

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| cby_status | string | 否 | 航班状态，如 `计划`、`延误`、`已到达` |
| cby_dep_city | string | 否 | 出发城市，如 `北京`、`上海` |

- 请求示例：

```
GET http://127.0.0.1:8309/api/flights
GET http://127.0.0.1:8309/api/flights?cby_status=延误
GET http://127.0.0.1:8309/api/flights?cby_dep_city=上海
```

- 响应格式（含 JSON 示例）：

```json
{
  "code": 0,
  "msg": "获取航班列表成功",
  "data": {
    "list": [
      {
        "cby_id": 10,
        "cby_flight_no": "MU2331",
        "cby_airline": "中国东方航空",
        "cby_dep_city": "西安",
        "cby_arr_city": "上海",
        "cby_dep_airport": "咸阳国际机场T3",
        "cby_arr_airport": "虹桥国际机场T2",
        "cby_dep_time": "2026-12-04 07:20:00",
        "cby_arr_time": "2026-12-04 09:45:00",
        "cby_status": "已到达",
        "cby_price": "1090.00",
        "cby_ontime_rate": "89.70"
      }
    ],
    "total": 10
  }
}
```

- 说明：过滤后无数据时仍返回 `code: 0`，`list` 为 `[]`、`total` 为 `0`；结果按 `cby_dep_time` 升序
- 修改时间：2026-12-04

---

## 5. 航班详情

- 路径：`/api/flights/:id`
- 方法：`GET`
- 请求参数（Path）：

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| id | number | 是 | 航班 ID（`cby_id`） |

- 请求示例：`GET http://127.0.0.1:8309/api/flights/1`
- 响应格式（含 JSON 示例）：

```json
{
  "code": 0,
  "msg": "获取航班详情成功",
  "data": {
    "cby_id": 1,
    "cby_flight_no": "CA1831",
    "cby_airline": "中国国际航空",
    "cby_dep_city": "北京",
    "cby_arr_city": "上海",
    "cby_dep_airport": "首都国际机场T3",
    "cby_arr_airport": "虹桥国际机场T2",
    "cby_dep_time": "2026-12-04 08:00:00",
    "cby_arr_time": "2026-12-04 10:20:00",
    "cby_status": "已到达",
    "cby_price": "1280.00",
    "cby_ontime_rate": "92.50"
  }
}
```

- 失败响应：航班不存在时 `{ "code": 1, "msg": "航班不存在", "data": null }`；ID 非法时 `msg` 为 `航班ID不合法`
- 修改时间：2026-12-04

---

## 6. 火车列表

- 路径：`/api/trains`
- 方法：`GET`
- 请求参数：无
- 请求示例：`GET http://127.0.0.1:8309/api/trains`
- 响应格式（含 JSON 示例）：

```json
{
  "code": 0,
  "msg": "获取火车列表成功",
  "data": {
    "list": [
      {
        "cby_id": 1,
        "cby_train_no": "G1",
        "cby_dep_city": "北京",
        "cby_arr_city": "上海",
        "cby_dep_station": "北京南站",
        "cby_arr_station": "上海虹桥站",
        "cby_dep_time": "2026-12-04 07:00:00",
        "cby_arr_time": "2026-12-04 11:29:00",
        "cby_duration": "4小时29分",
        "cby_seat_type": "商务座",
        "cby_price": "1748.00",
        "cby_status": "正常"
      }
    ],
    "total": 10
  }
}
```

- 修改时间：2026-12-04

---

## 7. 订单列表

- 路径：`/api/orders`
- 方法：`GET`
- 请求参数（Query，可选）：

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| cby_user_id | number | 否 | 用户 ID，不传则返回全部订单 |

- 请求示例：

```
GET http://127.0.0.1:8309/api/orders?cby_user_id=1
GET http://127.0.0.1:8309/api/orders
```

- 响应格式（含 JSON 示例）：

```json
{
  "code": 0,
  "msg": "获取订单列表成功",
  "data": {
    "list": [
      {
        "cby_id": 9,
        "cby_user_id": 1,
        "cby_type": "train",
        "cby_ref_id": 2,
        "cby_title": "北京南 → 上海虹桥 G7",
        "cby_passenger": "曹炳宇",
        "cby_id_card": "110101199801013456",
        "cby_amount": "626.00",
        "cby_status": "已完成",
        "cby_created_at": "2026-11-29 13:07:00"
      }
    ],
    "total": 2
  }
}
```

- 失败响应：`cby_user_id` 非正整数时 `{ "code": 1, "msg": "用户ID不合法", "data": null }`
- 修改时间：2026-12-04

---

## 8. 新建订单

- 路径：`/api/orders`
- 方法：`POST`
- 请求参数（Body，`application/json`）：

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| cby_user_id | number | 是 | 下单用户 ID |
| cby_type | string | 是 | 订单类型，仅 `flight` / `train` |
| cby_ref_id | number | 是 | 航班 ID 或车次 ID |
| cby_title | string | 是 | 订单标题，如 `广州 → 北京 CZ3902` |
| cby_passenger | string | 是 | 乘机/乘车人姓名 |
| cby_id_card | string | 是 | 证件号码 |
| cby_amount | number | 是 | 订单金额，需大于 0 |
| cby_status | string | 否 | 订单状态，默认 `待支付` |

- 请求示例：

```json
{
  "cby_user_id": 1,
  "cby_type": "flight",
  "cby_ref_id": 3,
  "cby_title": "广州 → 北京 CZ3902",
  "cby_passenger": "曹炳宇",
  "cby_id_card": "110101199801013456",
  "cby_amount": 1560
}
```

- 响应格式（成功，返回新订单）：

```json
{
  "code": 0,
  "msg": "创建订单成功",
  "data": {
    "cby_id": 13,
    "cby_user_id": 1,
    "cby_type": "flight",
    "cby_ref_id": 3,
    "cby_title": "广州 → 北京 CZ3902",
    "cby_passenger": "曹炳宇",
    "cby_id_card": "110101199801013456",
    "cby_amount": "1560.00",
    "cby_status": "待支付",
    "cby_created_at": "2026-12-04 14:36:00"
  }
}
```

- 失败响应：参数缺失或不合法时返回 `{ "code": 1, "msg": "具体原因", "data": null }`（如 `订单类型只能是 flight 或 train`、`订单金额不合法`）
- 修改时间：2026-12-04

---

## 9. 上传知识库文档

- 路径：`/api/kb/upload`
- 方法：`POST`
- 请求参数（Body，`application/json`）：

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| name | string | 是 | 文件名，仅支持 `.txt` / `.md` / `.markdown` |
| content | string | 是 | 文件文本内容，UTF-8，不超过 300KB |

- 请求示例：

```json
{
  "name": "cby_航旅客服知识库.txt",
  "content": "【退票规则】\n起飞前 4 小时以上退票，收取票面价 10% 手续费。"
}
```

- 响应格式（成功）：

```json
{
  "code": 0,
  "msg": "知识库上传成功",
  "data": {
    "cby_id": "m3k9x2ab7f1c",
    "cby_name": "cby_航旅客服知识库.txt",
    "cby_chunks": 18,
    "cby_size": 3821,
    "cby_created_at": "2026-12-05T13:20:00.000Z"
  }
}
```

- 失败响应：`{ "code": 1, "msg": "仅支持 TXT / Markdown 文件", "data": null }`、`文件内容不能为空`、`文件不能超过 300KB`、`未解析到有效知识片段`
- 说明：后端按空行分段，过短段落合并、超长段落按句切分，保存到 `backend/cby_kb_data/cby_kb_docs.json`
- 修改时间：2026-12-05

---

## 10. 知识库文档列表

- 路径：`/api/kb/docs`
- 方法：`GET`
- 请求参数：无
- 请求示例：`GET http://127.0.0.1:8309/api/kb/docs`
- 响应格式（含 JSON 示例）：

```json
{
  "code": 0,
  "msg": "获取知识库文档成功",
  "data": {
    "list": [
      {
        "cby_id": "m3k9x2ab7f1c",
        "cby_name": "cby_航旅客服知识库.txt",
        "cby_chunks": 18,
        "cby_size": 3821,
        "cby_created_at": "2026-12-05T13:20:00.000Z"
      }
    ],
    "total": 1
  }
}
```

- 修改时间：2026-12-05

---

## 11. 删除知识库文档

- 路径：`/api/kb/docs/:id`
- 方法：`DELETE`
- 请求参数（Path）：

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| id | string | 是 | 知识库文档 ID（`cby_id`） |

- 请求示例：`DELETE http://127.0.0.1:8309/api/kb/docs/m3k9x2ab7f1c`
- 响应格式（成功）：

```json
{
  "code": 0,
  "msg": "知识库文档已删除",
  "data": { "cby_id": "m3k9x2ab7f1c" }
}
```

- 失败响应：文档不存在时 `{ "code": 1, "msg": "知识库文档不存在", "data": null }`
- 修改时间：2026-12-05

---

## 12. 知识库检索增强问答

- 路径：`/api/kb/chat`
- 方法：`POST`
- 请求参数（Body，`application/json`）：

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| question | string | 是 | 用户问题 |
| history | array | 否 | 最近上下文，取最后 4 条，元素为 `{ role, content }` |

- 请求示例：

```json
{
  "question": "退票手续费怎么收？",
  "history": [
    { "role": "user", "content": "你好" },
    { "role": "assistant", "content": "您好，我是航旅纵横智能客服小横。" }
  ]
}
```

- 响应格式（已配置 API Key，`mode = "llm"`）：

```json
{
  "code": 0,
  "msg": "大模型问答完成",
  "data": {
    "answer": "您好，退票手续费按舱位和退票时间收取：起飞前 4 小时以上收取票面价 10%，4 小时内收取 20%。",
    "prompt": "你是“航旅纵横 App”的智能客服小横……【用户问题】\n退票手续费怎么收？",
    "mode": "llm",
    "model": "Qwen/Qwen2.5-7B-Instruct",
    "llm_error": null,
    "sources": [
      {
        "cby_doc_name": "cby_航旅客服知识库.txt",
        "cby_index": 2,
        "cby_score": 31,
        "cby_text": "【退票规则】起飞前 4 小时以上退票，收取票面价 10% 手续费……"
      }
    ]
  }
}
```

- 响应格式（未配置 Key 或调用失败，`mode = "local"`）：`msg` 为 `本地知识库问答完成`，`answer` 为首个片段内容（前缀“您好，”），`llm_error` 为失败原因（如 `未配置 LLM_API_KEY`、`请求超时（30 秒）`）
- 失败响应：问题为空时 `{ "code": 1, "msg": "问题不能为空", "data": null }`
- 说明：后端用中文二元组 + 英文/数字词计算片段得分，取 Top3 拼入提示词；提示词与模型返回同时打印到服务端控制台
- 修改时间：2026-12-05

---

## 13. 后台仪表盘统计数据

- 路径：`/api/admin/dashboard`
- 方法：`GET`
- 请求参数（Query，可选）：

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| days | number | 否 | 趋势统计天数，默认 7，范围 1-30 |

- 请求示例：`GET http://127.0.0.1:8309/api/admin/dashboard?days=7`
- 响应格式（含 JSON 示例）：

```json
{
  "code": 0,
  "msg": "获取仪表盘数据成功",
  "data": {
    "summary": {
      "user_total": 10,
      "flight_total": 10,
      "train_total": 10,
      "order_total": 28,
      "order_revenue": 27945.5,
      "today_orders": 2,
      "today_revenue": 1546.5
    },
    "trend": [
      { "date": "2026-12-03", "label": "12/3", "count": 1, "revenue": 70 },
      { "date": "2026-12-04", "label": "12/4", "count": 3, "revenue": 3261 }
    ],
    "order_status": [
      { "status": "已支付", "count": 13 },
      { "status": "已完成", "count": 8 },
      { "status": "待支付", "count": 5 },
      { "status": "已取消", "count": 2 }
    ],
    "flight_status": [
      { "status": "计划", "count": 4 },
      { "status": "已到达", "count": 3 }
    ],
    "recent_orders": [
      {
        "cby_id": 29,
        "cby_user_id": 8,
        "cby_nickname": "孙嘉怡",
        "cby_type": "train",
        "cby_title": "深圳北 → 厦门北 D2281",
        "cby_passenger": "孙嘉怡",
        "cby_amount": "196.50",
        "cby_status": "待支付",
        "cby_created_at": "2026-12-09 12:10:00"
      }
    ],
    "top_routes": [
      { "cby_title": "北京南 → 上海虹桥 G1", "count": 2, "revenue": "3496.00" }
    ]
  }
}
```

- 失败响应：`days` 不合法时 `{ "code": 1, "msg": "统计天数不合法", "data": null }`
- 修改时间：2026-12-09

---

## 14. 添加航班

- 路径：`/api/flights`
- 方法：`POST`
- 请求参数（Body，`application/json`）：

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| cby_flight_no | string | 是 | 航班号 |
| cby_airline | string | 是 | 航空公司 |
| cby_dep_city | string | 是 | 出发城市 |
| cby_arr_city | string | 是 | 到达城市 |
| cby_dep_airport | string | 是 | 出发机场 |
| cby_arr_airport | string | 是 | 到达机场 |
| cby_dep_time | string | 是 | 出发时间，格式 `YYYY-MM-DD HH:mm:ss` |
| cby_arr_time | string | 是 | 到达时间，格式 `YYYY-MM-DD HH:mm:ss` |
| cby_price | number | 是 | 票价，需大于等于 0 |
| cby_status | string | 否 | 航班状态，默认 `计划` |
| cby_ontime_rate | number | 否 | 准点率，范围 0-100，默认 100 |

- 请求示例：

```json
{
  "cby_flight_no": "CA9999",
  "cby_airline": "中国国际航空",
  "cby_dep_city": "北京",
  "cby_arr_city": "上海",
  "cby_dep_airport": "首都国际机场T3",
  "cby_arr_airport": "虹桥国际机场T2",
  "cby_dep_time": "2026-12-10 08:00:00",
  "cby_arr_time": "2026-12-10 10:20:00",
  "cby_price": 1280,
  "cby_status": "计划",
  "cby_ontime_rate": 95
}
```

- 响应格式（成功，返回新航班）：

```json
{
  "code": 0,
  "msg": "航班添加成功",
  "data": {
    "cby_id": 11,
    "cby_flight_no": "CA9999",
    "cby_airline": "中国国际航空",
    "cby_dep_city": "北京",
    "cby_arr_city": "上海",
    "cby_dep_airport": "首都国际机场T3",
    "cby_arr_airport": "虹桥国际机场T2",
    "cby_dep_time": "2026-12-10 08:00:00",
    "cby_arr_time": "2026-12-10 10:20:00",
    "cby_status": "计划",
    "cby_price": "1280.00",
    "cby_ontime_rate": "95.00"
  }
}
```

- 失败响应：必填字段缺失时 `msg` 为 `缺少必填字段：字段名`；票价不合法时 `msg` 为 `票价不合法`；准点率超出范围时 `msg` 为 `准点率不合法`
- 修改时间：2026-12-09

---

## 15. 删除航班

- 路径：`/api/flights/:id`
- 方法：`DELETE`
- 请求参数（Path）：`id`，航班 ID（`cby_id`），正整数
- 请求示例：`DELETE http://127.0.0.1:8309/api/flights/11`
- 响应格式（成功）：

```json
{
  "code": 0,
  "msg": "航班删除成功",
  "data": { "cby_id": 11 }
}
```

- 失败响应：ID 非正整数时 `{ "code": 1, "msg": "航班ID不合法", "data": null }`；记录不存在时 `{ "code": 1, "msg": "航班不存在", "data": null }`
- 修改时间：2026-12-09

---

## 16. 添加火车

- 路径：`/api/trains`
- 方法：`POST`
- 请求参数（Body，`application/json`）：

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| cby_train_no | string | 是 | 车次号 |
| cby_dep_city | string | 是 | 出发城市 |
| cby_arr_city | string | 是 | 到达城市 |
| cby_dep_station | string | 是 | 出发车站 |
| cby_arr_station | string | 是 | 到达车站 |
| cby_dep_time | string | 是 | 出发时间，格式 `YYYY-MM-DD HH:mm:ss` |
| cby_arr_time | string | 是 | 到达时间，格式 `YYYY-MM-DD HH:mm:ss` |
| cby_duration | string | 是 | 历时，如 `2小时` |
| cby_price | number | 是 | 票价，需大于等于 0 |
| cby_seat_type | string | 否 | 席别，默认 `二等座` |
| cby_status | string | 否 | 车次状态，默认 `正常` |

- 请求示例：

```json
{
  "cby_train_no": "G999",
  "cby_dep_city": "大连",
  "cby_arr_city": "沈阳",
  "cby_dep_station": "大连北站",
  "cby_arr_station": "沈阳站",
  "cby_dep_time": "2026-12-10 08:00:00",
  "cby_arr_time": "2026-12-10 10:00:00",
  "cby_duration": "2小时",
  "cby_seat_type": "二等座",
  "cby_price": 200,
  "cby_status": "正常"
}
```

- 响应格式（成功，返回新车次）：

```json
{
  "code": 0,
  "msg": "火车添加成功",
  "data": {
    "cby_id": 11,
    "cby_train_no": "G999",
    "cby_dep_city": "大连",
    "cby_arr_city": "沈阳",
    "cby_dep_station": "大连北站",
    "cby_arr_station": "沈阳站",
    "cby_dep_time": "2026-12-10 08:00:00",
    "cby_arr_time": "2026-12-10 10:00:00",
    "cby_duration": "2小时",
    "cby_seat_type": "二等座",
    "cby_price": "200.00",
    "cby_status": "正常"
  }
}
```

- 失败响应：必填字段缺失时 `msg` 为 `缺少必填字段：字段名`；票价不合法时 `msg` 为 `票价不合法`
- 修改时间：2026-12-09

---

## 17. 删除火车

- 路径：`/api/trains/:id`
- 方法：`DELETE`
- 请求参数（Path）：`id`，车次 ID（`cby_id`），正整数
- 请求示例：`DELETE http://127.0.0.1:8309/api/trains/11`
- 响应格式（成功）：

```json
{
  "code": 0,
  "msg": "火车删除成功",
  "data": { "cby_id": 11 }
}
```

- 失败响应：ID 非正整数时 `{ "code": 1, "msg": "车次ID不合法", "data": null }`；记录不存在时 `{ "code": 1, "msg": "车次不存在", "data": null }`
- 修改时间：2026-12-09

---

## 18. 添加用户

- 路径：`/api/users`
- 方法：`POST`
- 请求参数（Body，`application/json`）：

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| cby_account | string | 是 | 登录账号，不可重复 |
| cby_password | string | 是 | 登录密码 |
| cby_nickname | string | 是 | 用户昵称 |
| cby_phone | string | 否 | 手机号 |
| cby_level | string | 否 | 会员等级，默认 `普通会员` |

- 请求示例：

```json
{
  "cby_account": "cby_test_admin",
  "cby_password": "123456",
  "cby_nickname": "增删测试用户",
  "cby_phone": "13900000000",
  "cby_level": "普通会员"
}
```

- 响应格式（成功，返回新用户且不含密码）：

```json
{
  "code": 0,
  "msg": "用户添加成功",
  "data": {
    "cby_id": 11,
    "cby_account": "cby_test_admin",
    "cby_nickname": "增删测试用户",
    "cby_phone": "13900000000",
    "cby_level": "普通会员",
    "cby_created_at": "2026-12-09 13:54:53"
  }
}
```

- 失败响应：账号、密码、昵称缺失时 `{ "code": 1, "msg": "账号、密码、昵称不能为空", "data": null }`；账号重复时 `{ "code": 1, "msg": "账号已存在", "data": null }`
- 修改时间：2026-12-09

---

## 19. 删除用户

- 路径：`/api/users/:id`
- 方法：`DELETE`
- 请求参数（Path）：`id`，用户 ID（`cby_id`），正整数
- 请求示例：`DELETE http://127.0.0.1:8309/api/users/11`
- 响应格式（成功）：

```json
{
  "code": 0,
  "msg": "用户删除成功",
  "data": { "cby_id": 11 }
}
```

- 失败响应：ID 非正整数时 `{ "code": 1, "msg": "用户ID不合法", "data": null }`；记录不存在时 `{ "code": 1, "msg": "用户不存在", "data": null }`
- 修改时间：2026-12-09

---

## 20. 删除订单

- 路径：`/api/orders/:id`
- 方法：`DELETE`
- 请求参数（Path）：`id`，订单 ID（`cby_id`），正整数
- 请求示例：`DELETE http://127.0.0.1:8309/api/orders/29`
- 响应格式（成功）：

```json
{
  "code": 0,
  "msg": "订单删除成功",
  "data": { "cby_id": 29 }
}
```

- 失败响应：ID 非正整数时 `{ "code": 1, "msg": "订单ID不合法", "data": null }`；记录不存在时 `{ "code": 1, "msg": "订单不存在", "data": null }`
- 修改时间：2026-12-09

---

## 21. 重置密码

- 路径：`/api/users/reset-password`
- 方法：`POST`
- 请求参数（Body，`application/json`）：

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| cby_account | string | 是 | 登录账号 |
| cby_phone | string | 是 | 注册时填写的手机号，用于身份验证 |
| cby_new_password | string | 是 | 新密码，不少于 6 位 |

- 请求示例：

```json
{
  "cby_account": "zhangyuxin",
  "cby_phone": "13900139001",
  "cby_new_password": "newpw123456"
}
```

- 响应格式（成功）：

```json
{
  "code": 0,
  "msg": "密码重置成功，请重新登录",
  "data": { "cby_account": "zhangyuxin" }
}
```

- 失败响应：
  - 参数缺失：`{ "code": 1, "msg": "账号、手机号、新密码不能为空", "data": null }`
  - 手机号格式错误：`{ "code": 1, "msg": "手机号格式不正确", "data": null }`
  - 新密码不足 6 位：`{ "code": 1, "msg": "新密码不少于6位", "data": null }`
  - 账号不存在：`{ "code": 1, "msg": "账号不存在", "data": null }`
  - 手机号与账号不匹配：`{ "code": 1, "msg": "手机号与账号不匹配", "data": null }`
- 修改时间：2026-12-10

## 十五、登录接口（演示模式，2026-12-10 修改）

- 接口路径：`/api/login`
- HTTP 方法：`POST`
- 说明：课程演示模式下，**任意账号与密码均可登录**。账号已注册时返回该用户的真实信息；账号未注册时返回体验账号（`cby_id = 1`，昵称取输入的账号，等级 `体验会员`），便于直接进入行程页查看数据。响应中不返回密码字段。
- 请求参数（JSON）：

```json
{
  "account": "zhangyuxin",
  "password": "123"
}
```

- 响应格式（成功，已注册账号）：

```json
{
  "code": 0,
  "msg": "登录成功",
  "data": {
    "cby_id": 13,
    "cby_account": "zhangyuxin",
    "cby_nickname": "张雨欣",
    "cby_phone": "13800138013",
    "cby_level": "白银会员"
  }
}
```

- 响应格式（成功，未注册账号，返回体验账号）：

```json
{
  "code": 0,
  "msg": "登录成功",
  "data": {
    "cby_id": 1,
    "cby_account": "abc",
    "cby_nickname": "abc",
    "cby_phone": null,
    "cby_level": "体验会员"
  }
}
```

- 失败响应：
  - 账号或密码为空：`{ "code": 1, "msg": "账号和密码不能为空", "data": null }`
- 前端行为：登录页仅校验账号、密码非空与协议勾选；接口不可用（如 GitHub Pages 静态环境）时使用本地体验账号写入 `localStorage.cby_user` 并跳转，保证演示环境也能登录。
- 修改时间：2026-12-10

## 十六、登录接口恢复严格校验并新增体验登录（2026-12-10 修正）

- 说明：第十五节所述的“任意账号与密码均可登录”演示方案**已取消**，登录接口恢复为原有的账号密码严格校验（账号不存在或密码不一致均返回 `账号或密码错误`，响应不返回密码字段）。
- 体验登录：改为前端按钮方案，登录页新增“体验登录”按钮，点击后使用演示账号 `caobingyu / 123456` 调用 `/api/login`，成功后写入 `localStorage.cby_user` 并跳转；接口不可用（如 GitHub Pages 静态环境）时使用本地体验账号（`cby_id = 1`、昵称“曹炳宇”）。普通登录表单仍按账号长度、密码不少于 6 位、协议勾选进行校验。
- 接口路径：`/api/login`　HTTP 方法：`POST`
- 请求参数（JSON）：

```json
{ "account": "caobingyu", "password": "123456" }
```

- 响应格式（成功）：

```json
{
  "code": 0,
  "msg": "登录成功",
  "data": { "cby_id": 1, "cby_account": "caobingyu", "cby_nickname": "曹炳宇", "cby_phone": "13800138000", "cby_level": "黄金会员" }
}
```

- 失败响应：`{ "code": 1, "msg": "账号或密码错误", "data": null }`
- 修改时间：2026-12-10

## 十七、取消体验登录按钮并新增演示账号 1/1（2026-12-10 修正）

- 说明：第十六节新增的“体验登录”按钮与提示文案**已移除**；登录页恢复为单一账号密码表单。
- 前端校验调整：为支持演示账号 `1 / 1`，登录表单仅校验账号、密码非空与协议勾选，不再限制账号长度与密码位数（注册、找回密码的校验规则保持不变）。
- 登录接口 `/api/login` 逻辑不变，仍严格校验账号与密码，响应不返回密码字段。
- 演示账号：账号 `1`，密码 `1`，昵称“演示用户”，ID 23，已为其配置 2 条行程订单。
- 未登录访问行程页：显示模糊遮罩 + 锁图标 + “登录账号 解锁特权”按钮，点击跳转 `login.html?from=trip.html`；登录成功后回到行程页并按当前账号查询订单。
- 修改时间：2026-12-10

---

## 17. 后台管理写操作的管理员权限校验（2026-12-16）

以下写接口新增请求头 `X-Cby-Admin-Id`（登录用户在 `cby_users` 中的主键 ID），后端校验该用户 `cby_level = '管理员'` 后才执行：

| 接口路径 | 方法 | 说明 |
| --- | --- | --- |
| `/api/flights` | POST | 新增航班 |
| `/api/flights/:id` | DELETE | 删除航班 |
| `/api/trains` | POST | 新增火车 |
| `/api/trains/:id` | DELETE | 删除火车 |
| `/api/users` | POST | 新增用户 |
| `/api/users/:id` | DELETE | 删除用户 |
| `/api/orders/:id` | DELETE | 删除订单 |

请求头示例：

```http
X-Cby-Admin-Id: 23
```

未携带或用户非管理员时的响应：

```json
{ "code": 1, "msg": "无管理员权限，禁止修改数据", "data": null }
```

未登录（未携带请求头）时的响应：

```json
{ "code": 1, "msg": "请先使用管理员账号登录后台", "data": null }
```
