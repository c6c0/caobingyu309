/* 姓名：曹炳宇 | 学号：24002120309 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash */
/* =========================================================
 * 航旅客服（在线智能客服）JS - caobingyu
 * 功能：会话消息渲染、快捷问题分页、业务切换弹层、
 *       退改签/报销凭证 tab 切换、关键词自动问答
 * ========================================================= */

/* ---------------- 图标 ---------------- */
var CS_ICONS = {
  trip: '<svg viewBox="0 0 24 24"><path fill="#22c55e" d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>',
  ticket: '<svg viewBox="0 0 24 24"><path fill="#3b82f6" d="M22 10V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v3a2 2 0 0 1 0 4v3a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3a2 2 0 0 1 0-4z"/><path stroke="#fff" stroke-width="1.3" stroke-dasharray="2 2" d="M15.5 5.4v13.2"/><path fill="#fff" d="M6.6 9.4h2.6v1.7H6.6zm0 3.4h2.6v1.7H6.6zm4.1-3.4h2.2v1.7h-2.2zm0 3.4h2.2v1.7h-2.2z"/></svg>',
  suitcase: '<svg viewBox="0 0 24 24"><rect x="9" y="4" width="6" height="3" rx="1" fill="#fb923c"/><rect x="3" y="7" width="18" height="13" rx="2.5" fill="#fb923c"/><path stroke="#fff" stroke-width="1.2" d="M12 8v11"/></svg>',
  car: '<svg viewBox="0 0 24 24"><path fill="#16a34a" d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-1h12v1a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-8l-2.08-5.99zM6.5 16A1.5 1.5 0 1 1 8 14.5 1.5 1.5 0 0 1 6.5 16zm11 0a1.5 1.5 0 1 1 1.5-1.5 1.5 1.5 0 0 1-1.5 1.5z"/><path fill="#fff" opacity=".9" d="M5.6 11L7 7.2h10L18.4 11z"/></svg>',
  train: '<svg viewBox="0 0 24 24"><path fill="#10b981" d="M12 2c-4 0-8 .5-8 4v9.5A2.5 2.5 0 0 0 6.5 18H7v3l1-1h8l1 1v-3h.5a2.5 2.5 0 0 0 2.5-2.5V6c0-3.5-4-4-8-4zM7.5 17A1.5 1.5 0 1 1 9 15.5 1.5 1.5 0 0 1 7.5 17zm9 0a1.5 1.5 0 1 1 1.5-1.5 1.5 1.5 0 0 1-1.5 1.5z"/><path fill="#fff" d="M7 6.5h10v4H7z"/></svg>',
  crown: '<svg viewBox="0 0 24 24"><path fill="#f97316" d="M3.5 6.5l4.7 3.9L12 4l3.8 6.4 4.7-3.9-1.6 10.3H5.1z"/><rect x="5" y="18.6" width="14" height="2.2" rx="1.1" fill="#f97316"/></svg>',
  shield: '<svg viewBox="0 0 24 24"><path fill="#2563eb" d="M12 2L4 5.5V11c0 5 3.4 9.3 8 10.7 4.6-1.4 8-5.7 8-10.7V5.5z"/><path fill="#fff" d="M10.7 15.7l-3.2-3.2 1.4-1.4 1.8 1.8 4.4-4.4 1.4 1.4z"/></svg>',
  bag: '<svg viewBox="0 0 24 24"><path fill="#f59e0b" d="M18 7h-2a4 4 0 0 0-8 0H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2zM12 4.6A2.4 2.4 0 0 1 14.4 7H9.6A2.4 2.4 0 0 1 12 4.6z"/><circle cx="12" cy="13.5" r="2" fill="#fff"/></svg>',
  idcard: '<svg viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2.5" fill="#2563eb"/><circle cx="8.6" cy="10.4" r="2.2" fill="#fff"/><path fill="#fff" d="M5.2 16.6c0-1.9 2-3.2 3.4-3.2s3.4 1.3 3.4 3.2z"/><rect x="13.6" y="8.8" width="6" height="1.7" rx=".85" fill="#fff"/><rect x="13.6" y="12.6" width="5" height="1.7" rx=".85" fill="#fff"/></svg>',
  chevron: '<svg viewBox="0 0 24 24"><path fill="#c5cbd3" d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg>',
  thumbUp: '<svg viewBox="0 0 24 24"><path d="M1 21h4V9H1v12zM23 10c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.58 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z"/></svg>',
  thumbDown: '<svg viewBox="0 0 24 24"><path d="M15 3H6c-.83 0-1.54.5-1.84 1.22l-3.02 7.05c-.09.23-.14.47-.14.73v2c0 1.1.9 2 2 2h6.31l-.95 4.57-.03.32c0 .41.17.79.44 1.06L9.83 23l6.59-6.59c.36-.36.58-.86.58-1.41V5c0-1.1-.9-2-2-2zm4 0v12h4V3h-4z"/></svg>'
};

/* ---------------- 业务数据 ---------------- */
var CS_GREETING = '您好！智能客服小横为您服务，请问有什么可以帮您？';
var CS_FALLBACK = '不好意思小横没有看懂您的问题，可以更清晰的描述给小横吗？如：如何在线值机…等。';

/* quick：快捷问题（按页分组）；tabs：带分类的列表（按页分组） */
var CS_BIZ = {
  '行程/动态': {
    icon: 'trip',
    quick: [
      ['行程票价不展示', '手动添加行程问题', '行程未展示', '行程信息显示错误'],
      ['无法识别航班', '行程状态不更新', '历史行程缺失', '行程同步失败']
    ]
  },
  '航旅购票/报销': {
    icon: 'ticket',
    tabs: [
      {
        name: '退改签',
        pages: [
          ['我要退票/改期', '出票失败未退款', '退款什么时候到账', '我的退票费可以退多少钱？', '我的票买错了能改吗？'],
          ['如何办理改期', '退票手续费如何收取', '改期后差价怎么算', '航班变动如何退改', '儿童票如何退改']
        ]
      },
      {
        name: '报销凭证',
        pages: [
          ['如何开具报销凭证', '报销凭证什么时候寄出', '报销凭证丢失怎么办', '发票抬头填错怎么办', '电子发票怎么下载'],
          ['报销凭证可以开专票吗', '行程单有效期是多久', '退票后行程单怎么处理', '能否补开报销凭证', '报销凭证邮寄费用']
        ]
      }
    ]
  },
  '升舱/行李': {
    icon: 'suitcase',
    quick: [
      ['如何申请升舱', '升舱费用及规则', '免费行李额是多少', '如何购买额外行李'],
      ['行李损坏如何理赔', '登机口升舱怎么办理', '婴儿车可以托运吗', '行李可以直挂吗']
    ]
  },
  '接送机/用车': {
    icon: 'car',
    quick: [
      ['如何预约接送机', '接送机费用标准', '司机迟到怎么办', '如何取消用车订单'],
      ['发票怎么开具', '航班延误会影响接机吗', '可以指定上车地点吗', '用车如何改期']
    ]
  },
  '火车票': {
    icon: 'train',
    quick: [
      ['如何购买火车票', '火车票如何退改', '抢票失败会退款吗', '学生票怎么购买'],
      ['火车票报销凭证', '改签后座位会变吗', '没赶上火车怎么办', '儿童票怎么购买']
    ]
  },
  'PLUS会员': {
    icon: 'crown',
    quick: [
      ['PLUS会员权益有哪些', '如何开通PLUS会员', '会员如何续费', '会员礼包怎么领取']
    ]
  },
  '保险': {
    icon: 'shield',
    quick: [
      ['如何购买航意险', '保险如何理赔', '保单在哪里查看', '航班延误险怎么赔']
    ]
  },
  '免税': {
    icon: 'bag',
    quick: [
      ['如何预订免税商品', '免税商品在哪里提货', '免税订单如何取消', '免税额度是多少']
    ]
  },
  '用户注册认证': {
    icon: 'idcard',
    quick: [
      ['如何注册航旅纵横账号', '实名认证怎么操作', '认证失败怎么办', '如何修改手机号']
    ]
  }
};

/* 弹层中的业务顺序 */
var CS_ORDER = ['行程/动态', '航旅购票/报销', '升舱/行李', '接送机/用车', '火车票', 'PLUS会员', '保险', '免税', '用户注册认证'];

/* ---------------- 自动问答（按关键词匹配） ---------------- */
var CS_ANSWERS = [
  { re: /(退票|退改|改期|退款)/, a: '您好，关于机票退改签：1）进入「我的-全部订单」找到对应订单；2）点击「退票」或「改期」按提示操作；3）退款一般1-7个工作日原路退回，具体手续费以航司退改规则为准。' },
  { re: /(报销|发票|凭证|行程单)/, a: '您好，报销凭证（行程单/电子发票）可在「我的-全部订单-待开票」中申请，支持电子行程单在线下载；纸质行程单会按您填写的地址邮寄，请留意物流信息。' },
  { re: /(行李|托运)/, a: '您好，免费行李额以您购票时的舱位规定为准，可在订单详情中查看。如需增加行李额，可在「订单详情-额外行李」中购买，或前往机场柜台办理。' },
  { re: /(升舱)/, a: '您好，升舱可通过「订单详情-升舱」在线申请，也可在机场值机柜台或登机口办理。升舱费用根据航线和剩余座位实时计算，成功后会更新您的座位信息。' },
  { re: /(值机|座位|登机牌)/, a: '您好，航班起飞前48小时可在线值机。进入「行程」选择对应航班后点击「值机/登机牌」，即可选择座位并获取电子登机牌；如需更改座位，请在值机截止前重新选择。' },
  { re: /(接送机|用车|司机)/, a: '您好，接送机服务可在首页「接送机/用车」中预约，输入航班号后系统会自动匹配航班动态。如需取消或改期，请在司机接单前操作，以免产生费用。' },
  { re: /(火车票|抢票)/, a: '您好，火车票可在首页「火车票」中查询购买，支持在线选座、改签和退票。抢票成功后可在「我的-全部订单」中查看，未抢到票将自动全额退款。' },
  { re: /(PLUS|会员)/, a: '您好，PLUS会员可享机票立减、贵宾厅、航延保障等专属特权。开通路径：「我的-PLUS会员」，权益实时生效，可在会员中心查看使用明细。' },
  { re: /(保险|理赔|保单|延误险)/, a: '您好，航意险、延误险等可在购票时一并投保，也可在「我的-保险」中单独购买。理赔可在「我的-保险-申请理赔」上传材料，审核通过后赔款将转入您的账户。' },
  { re: /(免税|提货)/, a: '您好，免税商品可在「首页-免税」中预订，支持入境提货。提货时请携带本人护照及登机牌，在对应航站楼的免税提货点领取，提货前可在订单中查看提货指引。' },
  { re: /(注册|认证|实名|手机号|账号)/, a: '您好，注册与实名认证可在「我的」页面完成：点击头像-实名认证，按提示填写姓名与证件号并完成人脸核验。如需修改手机号，请前往「设置-账号与安全」。' },
  { re: /(订单)/, a: '您好，如需查询订单，请进入「我的-全部订单」，可按订单状态筛选。若订单显示异常，请提供订单号，小横将为您进一步核实。' },
  { re: /(行程|票价|航班)/, a: '您好，行程信息会在航班计划发布后自动同步。若未展示，请确认已登录并开启定位权限，也可点击「行程-手动添加行程」自行添加。' }
];

/* ---------------- 页面逻辑 ---------------- */
(function () {
  var main = document.getElementById('cby_cs_main');
  var mask = document.getElementById('cby_cs_mask');
  var sheet = document.getElementById('cby_cs_sheet');
  var grid = document.getElementById('cby_cs_grid');
  var form = document.getElementById('cby_cs_form');
  var input = document.getElementById('cby_cs_input');
  if (!main) return;

  var FEEDBACK_HTML = '<div class="cby_cs_feedback">' +
    '<button type="button" data-fb="up">' + CS_ICONS.thumbUp + '有用</button>' +
    '<button type="button" data-fb="down">' + CS_ICONS.thumbDown + '无用</button>' +
    '</div>';

  function cby_esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function cby_scrollBottom() {
    main.scrollTop = main.scrollHeight;
  }

  function cby_append(row) {
    main.appendChild(row);
    cby_scrollBottom();
    return row;
  }

  /* ----- 消息 ----- */
  function cby_userMsg(text) {
    var row = document.createElement('div');
    row.className = 'cby_cs_msg cby_cs_msg--user cby_fadein';
    row.innerHTML = '<div class="cby_cs_bubble">' + cby_esc(text) + '</div>';
    return cby_append(row);
  }

  function cby_tipMsg(text) {
    var row = document.createElement('div');
    row.className = 'cby_cs_tip cby_fadein';
    row.textContent = text;
    return cby_append(row);
  }

  function cby_botMsg(text) {
    var row = document.createElement('div');
    row.className = 'cby_cs_msg cby_cs_msg--bot cby_fadein';
    row.innerHTML = '<div class="cby_cs_bubble cby_cs_bubble--bot">' + cby_esc(text) + FEEDBACK_HTML + '</div>';
    return cby_append(row);
  }

  /* 先显示“正在输入”，收到接口返回后替换为回答 */
  function cby_typingRow() {
    var row = document.createElement('div');
    row.className = 'cby_cs_msg cby_cs_msg--bot cby_fadein';
    row.innerHTML = '<div class="cby_cs_bubble cby_cs_bubble--bot"><div class="cby_cs_typing"><span></span><span></span><span></span></div></div>';
    return cby_append(row);
  }

  function cby_fillBotRow(row, text) {
    row.innerHTML = '<div class="cby_cs_bubble cby_cs_bubble--bot">' + cby_esc(text) + FEEDBACK_HTML + '</div>';
    cby_scrollBottom();
  }

  function cby_matchAnswer(text) {
    for (var i = 0; i < CS_ANSWERS.length; i++) {
      if (CS_ANSWERS[i].re.test(text)) return CS_ANSWERS[i].a;
    }
    return CS_FALLBACK;
  }

  /* 对话历史（最多保留 4 轮），与知识库片段一起提交给后端 */
  var cby_chat_history = [];
  var cby_chat_busy = false;

  function cby_sendQuestion(text) {
    text = String(text || '').trim();
    if (!text || cby_chat_busy) return;
    cby_userMsg(text);
    var row = cby_typingRow();
    cby_chat_busy = true;

    fetch('/api/kb/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question: text, history: cby_chat_history })
    }).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    }).then(function (json) {
      console.log('[知识库问答] 接口返回：', json);
      if (!json || json.code !== 0 || !json.data) {
        throw new Error((json && json.msg) || '接口返回异常');
      }
      console.log('[发送给 LLM 的提示词]\n' + json.data.prompt);
      console.log('[LLM 返回内容]\n' + json.data.answer);
      if (json.data.mode !== 'llm') {
        console.warn('[LLM 未调用] ' + (json.data.llm_error || '当前为本地知识库回答'));
      }
      cby_chat_history.push({ role: 'user', content: text });
      cby_chat_history.push({ role: 'assistant', content: json.data.answer });
      if (cby_chat_history.length > 8) cby_chat_history = cby_chat_history.slice(-8);
      cby_fillBotRow(row, json.data.answer);
    }).catch(function (err) {
      console.error('[知识库问答失败，使用本地关键词兜底]', err);
      cby_fillBotRow(row, cby_matchAnswer(text));
    }).then(function () {
      cby_chat_busy = false;
    });
  }

  /* ----- 引导卡片 ----- */
  function cby_pagerHTML(page, total) {
    if (total < 2) return '';
    return '<div class="cby_cs_pager">' +
      '<button type="button" class="cby_cs_pager__btn' + (page === 0 ? ' cby_cs_pager__btn--disabled' : '') + '" data-dir="-1"' + (page === 0 ? ' disabled' : '') + '>‹ 上一页</button>' +
      '<span class="cby_cs_pager__num">' + (page + 1) + '/' + total + '</span>' +
      '<button type="button" class="cby_cs_pager__btn' + (page === total - 1 ? ' cby_cs_pager__btn--disabled' : '') + '" data-dir="1"' + (page === total - 1 ? ' disabled' : '') + '>下一页 ›</button>' +
      '</div>';
  }

  function cby_renderQuick(panel) {
    var biz = CS_BIZ[panel.dataset.biz];
    var page = parseInt(panel.dataset.page, 10) || 0;
    var pages = biz.quick;
    panel.innerHTML =
      '<div class="cby_cs_panel__title">您可能想问：</div>' +
      '<div class="cby_cs_quick">' +
      pages[page].map(function (q) {
        return '<button type="button" class="cby_cs_quick__btn" data-q="' + cby_esc(q) + '">' + cby_esc(q) + '</button>';
      }).join('') +
      '</div>' + cby_pagerHTML(page, pages.length);
  }

  function cby_renderMenu(panel) {
    var biz = CS_BIZ[panel.dataset.biz];
    var tabIdx = parseInt(panel.dataset.tab, 10) || 0;
    var page = parseInt(panel.dataset.page, 10) || 0;
    var tab = biz.tabs[tabIdx];
    panel.innerHTML =
      '<div class="cby_cs_tabs">' +
      biz.tabs.map(function (t, i) {
        return '<button type="button" class="cby_cs_tab' + (i === tabIdx ? ' cby_cs_tab--active' : '') + '" data-tab="' + i + '">' + cby_esc(t.name) + '</button>';
      }).join('') +
      '</div>' +
      '<div class="cby_cs_list">' +
      tab.pages[page].map(function (item) {
        return '<button type="button" class="cby_cs_list__item" data-q="' + cby_esc(item) + '"><span>' + cby_esc(item) + '</span>' + CS_ICONS.chevron + '</button>';
      }).join('') +
      '</div>' + cby_pagerHTML(page, tab.pages.length);
  }

  function cby_addBizCard(name) {
    var biz = CS_BIZ[name];
    if (!biz) return;
    var row = document.createElement('div');
    row.className = 'cby_cs_msg cby_cs_msg--bot cby_fadein';
    var panel = document.createElement('div');
    panel.className = 'cby_cs_panel';
    panel.dataset.biz = name;
    panel.dataset.page = '0';
    if (biz.tabs) {
      panel.dataset.type = 'menu';
      panel.dataset.tab = '0';
      cby_renderMenu(panel);
    } else {
      panel.dataset.type = 'quick';
      cby_renderQuick(panel);
    }
    row.appendChild(panel);
    cby_append(row);
  }

  function cby_addBizFlow(name, echo) {
    if (echo) cby_userMsg(name);
    cby_tipMsg(name + '业务已成功接入会话');
    cby_botMsg(CS_GREETING);
    cby_addBizCard(name);
  }

  /* ----- 事件：消息区（快捷问题、分页、tab、有用/无用） ----- */
  main.addEventListener('click', function (e) {
    var fb = e.target.closest('.cby_cs_feedback button');
    if (fb) {
      var wrap = fb.parentNode;
      var wasOn = fb.classList.contains('cby_cs_feedback--on');
      wrap.querySelectorAll('button').forEach(function (b) {
        b.classList.remove('cby_cs_feedback--on');
      });
      if (!wasOn) {
        fb.classList.add('cby_cs_feedback--on');
        cby_toast('感谢您的反馈');
      }
      return;
    }

    var panel = e.target.closest('.cby_cs_panel');
    if (!panel) return;

    var tab = e.target.closest('.cby_cs_tab');
    if (tab && panel.dataset.type === 'menu') {
      panel.dataset.tab = tab.dataset.tab;
      panel.dataset.page = '0';
      cby_renderMenu(panel);
      return;
    }

    var pagerBtn = e.target.closest('.cby_cs_pager__btn');
    if (pagerBtn && !pagerBtn.disabled) {
      panel.dataset.page = String(parseInt(panel.dataset.page, 10) + parseInt(pagerBtn.dataset.dir, 10));
      if (panel.dataset.type === 'menu') cby_renderMenu(panel);
      else cby_renderQuick(panel);
      cby_scrollBottom();
      return;
    }

    var q = e.target.closest('[data-q]');
    if (q && panel.contains(q)) cby_sendQuestion(q.dataset.q);
  });

  /* ----- 弹层：更换咨询业务 ----- */
  CS_ORDER.forEach(function (name) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cby_cs_biz';
    btn.dataset.biz = name;
    btn.innerHTML = CS_ICONS[CS_BIZ[name].icon] + '<span>' + cby_esc(name) + '</span>';
    grid.appendChild(btn);
  });

  function cby_openSheet() {
    mask.classList.add('cby_cs_mask--show');
    sheet.classList.add('cby_cs_sheet--show');
  }

  function cby_closeSheet() {
    mask.classList.remove('cby_cs_mask--show');
    sheet.classList.remove('cby_cs_sheet--show');
  }

  grid.addEventListener('click', function (e) {
    var btn = e.target.closest('.cby_cs_biz');
    if (!btn) return;
    cby_closeSheet();
    cby_addBizFlow(btn.dataset.biz, true);
  });

  document.getElementById('cby_cs_switch').addEventListener('click', cby_openSheet);
  document.getElementById('cby_cs_close').addEventListener('click', cby_closeSheet);
  mask.addEventListener('click', cby_closeSheet);

  /* ----- 订单咨询 / 输入发送 ----- */
  document.getElementById('cby_cs_order').addEventListener('click', function () {
    cby_sendQuestion('订单咨询');
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    cby_sendQuestion(input.value);
    input.value = '';
  });

  /* ----- 知识库上传与管理 ----- */
  var kbMask = document.getElementById('cby_cs_kb_mask');
  var kbSheet = document.getElementById('cby_cs_kb_sheet');
  var kbFile = document.getElementById('cby_cs_kb_file');
  var kbPick = document.getElementById('cby_cs_kb_pick');
  var kbSubmit = document.getElementById('cby_cs_kb_submit');
  var kbFilename = document.getElementById('cby_cs_kb_filename');
  var kbList = document.getElementById('cby_cs_kb_list');
  var cby_kb_pending = null;

  function cby_kb_open() {
    kbMask.classList.add('cby_cs_mask--show');
    kbSheet.classList.add('cby_cs_sheet--show');
  }

  function cby_kb_close() {
    kbMask.classList.remove('cby_cs_mask--show');
    kbSheet.classList.remove('cby_cs_sheet--show');
  }

  function cby_format_size(bytes) {
    var n = Number(bytes) || 0;
    if (n >= 1024 * 1024) return (n / 1024 / 1024).toFixed(2) + ' MB';
    if (n >= 1024) return (n / 1024).toFixed(1) + ' KB';
    return n + ' B';
  }

  function cby_kb_render(list) {
    if (!list || !list.length) {
      kbList.innerHTML = '<div class="cby_cs_kb_empty">暂无知识库文档，请先上传 TXT / MD 文件</div>';
      return;
    }
    kbList.innerHTML = list.map(function (doc) {
      var date = String(doc.cby_created_at || '').replace('T', ' ').slice(0, 16);
      return '<div class="cby_cs_kb_doc">' +
        '<div class="cby_cs_kb_doc__main">' +
        '<div class="cby_cs_kb_doc__name">' + cby_esc(doc.cby_name) + '</div>' +
        '<div class="cby_cs_kb_doc__meta">' + doc.cby_chunks + ' 个片段 · ' + cby_format_size(doc.cby_size) + ' · ' + cby_esc(date) + '</div>' +
        '</div>' +
        '<button type="button" class="cby_cs_kb_doc__del" data-id="' + cby_esc(doc.cby_id) + '">删除</button>' +
        '</div>';
    }).join('');
  }

  function cby_kb_load() {
    fetch('/api/kb/docs').then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    }).then(function (json) {
      console.log('[知识库列表] 接口返回：', json);
      var list = json && json.data && json.data.list ? json.data.list : [];
      cby_kb_render(list);
    }).catch(function (err) {
      console.error('[知识库列表] 读取失败：', err);
      cby_kb_render([]);
    });
  }

  if (kbPick) {
    document.getElementById('cby_cs_kb_btn').addEventListener('click', cby_kb_open);
    document.getElementById('cby_cs_kb_close').addEventListener('click', cby_kb_close);
    kbMask.addEventListener('click', cby_kb_close);
    kbPick.addEventListener('click', function () { kbFile.click(); });

    kbFile.addEventListener('change', function () {
      var file = kbFile.files && kbFile.files[0];
      if (!file) return;
      if (!/\.(txt|md|markdown)$/i.test(file.name)) {
        cby_toast('仅支持 TXT / MD 文件');
        kbFile.value = '';
        return;
      }
      if (file.size > 300 * 1024) {
        cby_toast('文件不能超过 300KB');
        kbFile.value = '';
        return;
      }
      var reader = new FileReader();
      reader.onload = function () {
        cby_kb_pending = { name: file.name, content: String(reader.result || '') };
        kbFilename.textContent = file.name + '（' + cby_format_size(file.size) + '）';
      };
      reader.onerror = function () {
        console.error('[知识库] 文件读取失败');
        cby_toast('文件读取失败');
      };
      reader.readAsText(file, 'utf-8');
    });

    kbSubmit.addEventListener('click', function () {
      if (!cby_kb_pending) {
        cby_toast('请先选择知识库文件');
        return;
      }
      kbSubmit.disabled = true;
      fetch('/api/kb/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cby_kb_pending)
      }).then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      }).then(function (json) {
        console.log('[知识库上传] 接口返回：', json);
        if (!json || json.code !== 0) throw new Error((json && json.msg) || '上传失败');
        cby_toast('知识库上传成功');
        cby_kb_pending = null;
        kbFile.value = '';
        kbFilename.textContent = '未选择文件';
        cby_kb_load();
      }).catch(function (err) {
        console.error('[知识库上传失败]', err);
        cby_toast('上传失败：' + err.message);
      }).then(function () {
        kbSubmit.disabled = false;
      });
    });

    kbList.addEventListener('click', function (e) {
      var btn = e.target.closest('.cby_cs_kb_doc__del');
      if (!btn) return;
      fetch('/api/kb/docs/' + encodeURIComponent(btn.dataset.id), { method: 'DELETE' })
        .then(function (res) { return res.json(); })
        .then(function (json) {
          console.log('[知识库删除] 接口返回：', json);
          if (json && json.code === 0) {
            cby_toast('已删除');
            cby_kb_load();
          } else {
            cby_toast((json && json.msg) || '删除失败');
          }
        })
        .catch(function (err) {
          console.error('[知识库删除失败]', err);
          cby_toast('删除失败');
        });
    });

    cby_kb_load();
  }

  /* ----- 初始化：默认进入行程/动态业务 ----- */
  cby_addBizFlow('行程/动态', true);
})();
