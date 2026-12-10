# caobingyu_prompt.md

> 记录规则：每次向 AI 发出开发指令后，按「时间 | 提示词全文 | 大模型名称」追加，禁止覆盖已有内容。

---

## 2026-12-04 15:20 | 大模型：DeepSeek-V4.1-Flash

**提示词全文：**

给我重新制作并修改航旅APP网页，按照以下规则在当前项目根目录对照 AGENTS.md，修改并写入以下规则。

## 项目结构与技术栈
- 前端：frontend/ 目录
  - 原生 HTML、CSS、JavaScript，禁止使用任何第三方库、框架、CDN 链接
  - 目录结构：frontend/ 下建 css/、js/、fonts/、images/ 子目录；fonts/ 存放 iconfont 图标文件（如果有）
- 后端：backend/ 目录，Node.js + Express，RESTful+MVC 风格，所有接口以 /api/ 为前缀，端口固定为 8309。
- 使用 express.static 托管 frontend/ 静态资源目录。
- 后端通过 cors 中间件开放全部跨域访问，本配置仅用于课程作业。
- 后端依赖安装：预先将 npm 源切换为国内镜像：npm config set registry https://registry.npmmirror.com
- 后端依赖安装：npm i 包名
- 数据库：MySQL（用户名 root、密码：680601）
- 数据库凭据写入 backend/.env（变量名：DB_USER、DB_PASSWORD、DB_HOST、DB_NAME），不得出现在代码或 AGENTS.md 中；.env 同时加入 .gitignore
- 根据后端的要求自行建立和修改数据库表，每张表建立后，插入至少 8 条有真实业务意义的测试数据

## 命名与注释
- CSS 类名、JS 变量名、JS 函数名、数据库表名（及字段相关命名）一律以 cby_ 开头
- 每个文件头部包含注释块：姓名：曹炳宇 | 学号：24002120309 | 时间：yyyy-mm-dd | 大模型：{本次使用的大模型名称}

## 记录文件（一律追加写入，禁止覆盖已有内容）
- caobingyu_prompt.md（项目根目录）：每次向 AI 发出开发指令后，追加记录：时间 | 提示词全文 | 大模型名称
- backend/cby_interface.md：每次创建或修改接口后，追加：接口路径 | HTTP 方法 | 请求参数（含示例）| 响应格式（含 JSON 示例）| 修改时间
- backend/cby_database.md：每次建表、改表或插入数据后，按执行顺序追加对应 SQL 语句（含测试数据的 INSERT），要求仅凭此文件即可在新机器上完整重建数据库
- 统一 JSON 响应格式：{ "code": 0, "msg": "提示信息", "data": {...} }，code=0 表示成功，非 0 表示失败

---

## 2026-12-05 16:30 | 大模型：DeepSeek-V4.1-Flash

**提示词全文：**

删除2.2.3　数据库记录 / 数据文件的数据库表与测试数据截图，用MySQL Workbench 8.0 CE  密码680601替我制作一组数据并截图粘贴到文件里边

**执行说明：** 使用 MySQL Workbench 8.0 连接 MySQL（root），执行 USE cby_hanglv、SHOW TABLES、SELECT cby_users、SELECT cby_flights，截取表清单与测试数据结果，替换报告 2.2.3 中原有截图。

---

## 2026-12-05 16:55 | 大模型：Kimi-K3.1-Pro

**提示词全文：**

替我撰写一下三、AI 使用说明与项目总结

**执行说明：** 在《高级网页设计I 三级项目报告2026-曹炳宇.docx》第三章中按原样式补写 3.1 AI 使用说明与 3.2 项目总结，涵盖 AI 工具与提示词使用、前后端及数据库协作、调试验证、项目成果、技术收获、不足与改进方向，并核对保存后的段落和页码。

---

## 2026-12-05 20:30 | 大模型：DeepSeek-V4.1-Flash

**提示词全文：**

将这份文档修改为之前制作的航旅纵横APP的所有相关内容和截图

**执行说明：** 将桌面《24002120309-曹炳宇.docx》（原海尔智家 LLM 应用报告）改写为航旅纵横仿站项目报告：正文替换为 frontend/ 13 个页面、backend/ Node.js + Express（8309、/api、MVC）、MySQL cby_hanglv 四表 42 条数据、智能客服关键词应答、接口联调与测试等内容；配图替换为项目首页、航旅客服、个人中心、后台管理、接口自测与 JSON 数据截图，并新增前后端结构示意图，共 6 页。

---

## 2026-12-05 20:56 | 大模型：DeepSeek-V4.1-Flash

**提示词全文：**

将这份文档修改为之前制作的航旅纵横APP的所有相关内容和截图,不要修改文档中的格式

**执行说明：** 将桌面《新-24002120307-董文博.docx》（同模板的海尔智家报告）按航旅纵横项目改写：仅替换正文文字与配图，不改变字体、样式、编号与页面设置；保留学号、姓名、班级、得分等个人信息。正文覆盖 frontend/ 13 个页面、backend/ 8309 端口 /api 接口、MySQL cby_hanglv 四表 42 条数据、智能客服关键词应答、接口与数据测试；配图替换为前后端结构示意图、首页/客服/我的三张手机截图、后台管理截图、接口自测与航班 JSON 截图，成品 50 段、7 图、7 页，图分别位于第 1、2、3、4、5、6、6 页的原图位置。

---

## 2026-12-05 21:45 | 大模型：DeepSeek-V4.1-Flash

**提示词全文：**

为制作的航旅纵横ai客服上传一部分知识库，并且完成以上报告和截图，要保证文档的格式不变，可以使用桌面的WPS Office进行图片插入工作

以航旅纵横的ai客服为原型，填写这个项目报告

**执行说明：** 新增 `knowledge_base/` 两份知识库（TXT 18 段、MD 15 段）；后端新增 `cby_kb_model.js`、`cby_llm_service.js`、`cby_kb_controller.js`、`cby_kb_routes.js`，提供 `/api/kb/upload`、`/api/kb/docs`、`/api/kb/docs/:id`、`/api/kb/chat`，按空行分段、中文二元组关键词检索 Top3、OpenAI 兼容接口调用大模型，未配置 `LLM_API_KEY` 时降级为本地知识库回答；前端 `service.html` 增加“知识库”面板（上传 TXT/MD、列表、删除），`cby_service.js` 改为请求 `/api/kb/chat` 并在控制台输出提示词与返回内容。报告按航旅纵横 AI 客服原型填写实施过程、项目实现与项目测试，使用 WPS Office 仅替换文字与插图，保持原模板字体、字号、颜色、编号与页面设置，成品 43 段、5 图、3 页，另存为桌面 `24002120309-曹炳宇.doc`（原文件被 WPS 占用，同目录保留 `LLM应用设计-项目报告(1)-模板备份.doc`）。

---

## 2026-12-09 13:30 | 大模型：Kimi-K3.1-Pro

**提示词全文：**

替我在制作的航旅纵横网页APP中添加一个后台管理 / 仪表盘

**执行说明：** 升级已有 `frontend/admin.html` 为真实数据驱动的后台仪表盘。后端新增 `cby_dashboard_model.js`、`cby_dashboard_controller.js`、`cby_dashboard_routes.js`，提供 `/api/admin/dashboard?days=7` 接口，返回用户/航班/订单统计、近 N 日订单趋势、订单状态分布、航班状态分布、热门航线 TOP5、最新订单列表；为趋势图补充 16 条近期测试订单（2026-12-04 至 2026-12-09），订单总数变为 28 条。前端重写 `admin.html` 与 `cby_admin.js`，使用原生 SVG 绘制环形图、CSS 柱状图与进度条，接入 `/api/flights`、`/api/orders`、`/api/users` 替换原静态假数据；在 `index.html` 顶部增加后台管理入口图标。

---

## 2026-12-09 13:56 | 大模型：Kimi-K3.1-Pro

**提示词全文：**

将之前在MySQL Workbench 8.0 CE中制作的表格插入到后台管理中，并且使那些表格能在后台管理中删除和添加表格

**执行说明：** 将 MySQL 中的 `cby_flights`、`cby_trains`、`cby_orders`、`cby_users` 四张业务表以真实数据表格接入后台管理，实现表内记录的新增与删除。后端为航班、火车、用户补充 POST 创建与 DELETE 删除接口，为订单补充 DELETE 删除接口，并完成参数校验、账号查重及统一 JSON 响应；前端升级 `frontend/admin.html` 与 `frontend/js/cby_admin.js`，侧边栏包含数据概览、航班管理、火车管理、订单管理和用户管理，每个管理面板提供添加按钮、动态表单模态框和逐行删除按钮，操作成功后刷新当前表格与仪表盘统计；`frontend/css/cby_style.css` 增加对应按钮、表单及模态框样式。已在浏览器实际验证火车 G999 和用户 `cby_test_admin` 的添加与删除，测试记录均已删除，数据库恢复为航班 10 条、火车 10 条、订单 28 条、用户 10 条；接口详情已追加至 `backend/cby_interface.md`。

---

## 2026-12-09 14:20 | 大模型：Kimi-K3.1-Pro

**提示词全文：**

替我修改制作的航旅纵横APP网页，修改行程这一网页，如上图所示，不能使用图中的原数据，要进行修改，并且使其没登录之前的权限和行程无法观看，只有登录之后才能查询与观看，让登录与没登录之前要有区别（也可以添加其他的权限限制）

**执行说明：** 重写 `frontend/trip.html`：未登录时不请求任何订单接口，只渲染灰色模糊占位骨架、白色锁图标和“登录账号 解锁特权”按钮，直接读取不到登录态即显示锁定层；登录后按 `localStorage` 中当前用户 ID 查询 `GET /api/orders?cby_user_id=x` 并关联航班、火车数据，按参考截图的移动端风格实现“待出行、已结束、家人行程”三个页签，已结束含累计次数与航班/火车统计及类型筛选，家人行程为亲友守护介绍页。右上角“···”菜单提供退出登录，退出后立即清除登录态并恢复锁定。`frontend/login.html` 支持 `?from=trip.html` 登录后返回行程页，并移除登录服务不可用时的离线演示兜底，避免未验证登录却解锁受保护页面。

---

## 2026-12-10 10:05 | 大模型：DeepSeek-V4.1-Flash

**提示词全文：**

完善网页APP的登录账号与密码

**执行说明：** 完善登录体系的账号与密码功能。`frontend/login.html` 改为单页三面板：登录、创建账号、重置密码，原“创建账号”“忘记密码”死链改为面板切换；注册校验账号 3-20 位字母数字下划线、密码不少于 6 位、两次密码一致、昵称必填、手机号 11 位，调用 `POST /api/users` 入库并自动回填账号；找回密码校验账号与注册手机号后调用新增接口 `POST /api/users/reset-password` 重置密码，成功后回到登录面板；登录增加行内错误提示、按钮加载态、记住上次账号，密码框支持显示/隐藏。后端在 `cby_user_model.js` 新增 `cby_update_user_password`，`cby_user_controller.js` 新增 `cby_reset_password`（参数、手机号格式、账号存在性与手机号匹配校验），`cby_user_routes.js` 注册 `POST /users/reset-password`。后台“用户管理”沿用原有添加用户表单（登录账号 + 登录密码 + 昵称 + 手机号 + 会员等级），本次通过该流程录入 4 个可登录账号：`zhangyuxin / Zy2024@hanglv`、`liuhaoran / Lhr2024@hanglv`、`chenjiayi / Cjy2024@hanglv`、`yangzimo / Yzm2024@hanglv`。接口验证：已有账号登录、注册成功、重复账号拦截、注册后直接登录、手机号不匹配拦截、重置密码后旧密码失效新密码可登录、测试账号删除，全部通过；接口文档与建库 SQL 已分别追加至 `backend/cby_interface.md`、`backend/cby_database.md`。

---

## 2026-12-10 10:40 | 大模型：DeepSeek-V4.1-Flash

**提示词全文：**

启动桌面的MySQL Workbench 8.0 CE 密码：680601将航班、火车、订单、用户的数据或者生成新的数据进行上传整合到航旅纵横网页APP后台管理中

**执行说明：** 启动本机 `C:\Program Files\MySQL\MySQL Workbench 8.0\MySQLWorkbench.exe`（已确认进程运行）。核对 `cby_hanglv` 四张业务表数据后，生成并导入新数据：6 条航班（CA1875、MU5678、CZ3315、HU7802、ZH9843、3U8633）、6 条火车（G1023、D3078、G6088、K1152、G7331、D6206）、5 个用户（wangxinyi、sunzhiyuan、hejiahui、tanmingze、xujingwen）、12 条订单（ID 31-42，状态覆盖待支付/已支付/已完成/已取消）。因历史测试记录删除导致航班、火车 ID 11 为空档，新记录实际 ID 为 12-17，已执行 `UPDATE cby_orders SET cby_ref_id = cby_ref_id + 1 WHERE cby_id BETWEEN 31 AND 42` 修正订单关联。通过后台接口复核：航班 16 条、火车 16 条、订单 40 条、用户 19 条，无孤立订单、订单标题与所关联班次一致、中文数据正常、用户列表不返回密码，仪表盘接口正常。SQL 已追加至 `backend/cby_database.md`。

---

## 2026-12-10 11:20 | 大模型：DeepSeek-V4.1-Flash

**提示词全文：**

在线链接后台管理数据加载失败

**执行说明：** 原因是在线页面由 GitHub Pages 以 HTTPS 托管，后台请求 `http://127.0.0.1:8309` 会被浏览器按混合内容拦截，而本地后端也不在公网。为让线上后台能正常显示数据，新增静态快照兜底：生成 `frontend/data/cby_admin_demo.json`（含仪表盘、航班 16 条、火车 16 条、订单 40 条、用户 19 条）；`frontend/js/cby_admin.js` 增加 `cby_admin_api()` 包装，接口请求失败时自动读取快照并返回同结构数据，同时显示提示条、禁用添加与删除（点击提示需启动本地后端）；`frontend/admin.html` 增加 `#cby_admin_demo_tip` 提示条，`frontend/css/cby_style.css` 增加对应样式。本地后端运行时仍走真实接口，增删功能不受影响。自检：JS 语法、快照 JSON 结构与计数、五个列表/仪表盘加载函数均已改用兜底封装。

---

## 2026-12-10 11:50 | 大模型：DeepSeek-V4.1-Flash

**提示词全文：**

将数据上传到githup中使其后台管理中的数据能完整展示

**执行说明：** 把静态快照从“二次请求 JSON 文件”改为随页面脚本直接加载，消除线上读取快照失败的可能：新增 `frontend/js/cby_admin_demo_data.js`（挂载 `window.CBY_ADMIN_DEMO`，含仪表盘、航班 16 条、火车 16 条、订单 40 条、用户 19 条），`frontend/admin.html` 在 `cby_admin.js` 之前引入该脚本并给 CSS/JS 加 `v=20261210` 版本参数避免浏览器缓存旧文件；`cby_admin.js` 的 `cby_admin_load_demo()` 改为优先读取脚本内嵌数据，删除原 `frontend/data/cby_admin_demo.json`。接口可用时仍使用真实数据，接口不可用时用内嵌快照完整展示四个管理面板。自检：脚本语法、快照四项计数、脚本加载顺序（数据脚本先于 cby_admin.js）、版本参数均通过。

---

---

## 2026-12-10 12:15 | 大模型：DeepSeek-V4.1-Flash

**提示词全文：**

对于登录方式使任何账号与密码都可以登录

**执行说明：** 将登录改为课程演示模式（任意账号与密码均可登录）。后端 `cby_user_controller.js` 的 `cby_login` 去掉密码比对：账号已注册返回该用户真实信息（不含密码），账号未注册返回体验账号（`cby_id = 1`、昵称取输入账号、等级“体验会员”），仅校验账号与密码非空。前端 `login.html` 去掉账号长度与密码 6 位限制，仅保留非空与协议勾选校验；接口不可用（如 GitHub Pages 静态环境）时自动使用本地体验账号写入 `localStorage.cby_user` 并跳转，保证线上也能登录；登录按钮下方新增“演示模式：任意账号与密码均可登录”提示与对应样式。已验证：已注册账号配错误密码可登录、未注册账号可登录、空账号或空密码被拦截、响应不含密码字段、体验账号 ID 为 1 可进入行程页查询订单；接口文档已追加至 `backend/cby_interface.md` 第十五节。

---

## 2026-12-10 12:40 | 大模型：DeepSeek-V4.1-Flash

**提示词全文：**

1

**执行说明：** 按用户选择的方案一实现“体验登录”。撤销上一版“任意账号密码均可登录”的后端改动，`cby_login` 恢复账号密码严格校验（该文件已与仓库版本一致，无残留改动并重启服务生效）。前端 `login.html` 登录表单恢复账号长度与密码 6 位校验，新增“体验登录”按钮与提示文案：点击后以演示账号 `caobingyu / 123456` 调用 `/api/login`，成功写入登录态并跳转；接口不可用时使用本地体验账号（`cby_id = 1`、曹炳宇），保证 GitHub Pages 静态环境也能演示。验证：`caobingyu` 错误密码返回“账号或密码错误”、正确密码登录成功且不返回密码字段、其他账号错误密码同样被拒绝。接口文档追加第十六节说明。
