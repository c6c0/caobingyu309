/* 姓名：曹炳宇 | 学号：24002120309 | 时间：2026-12-10 | 大模型：DeepSeek-V4.1-Flash */
/* =========================================================
 * 后台管理 / 数据仪表盘 JS - caobingyu
 * 功能：侧边栏切换、真实数据渲染、图表、各表增删操作
 * ========================================================= */
document.addEventListener('DOMContentLoaded', function () {

  /* ---------- 管理员权限校验：仅管理员账号可进入后台 ---------- */
  var cby_admin_user = null;
  try {
    cby_admin_user = JSON.parse(localStorage.getItem('cby_user') || 'null');
  } catch (cby_err) {
    cby_admin_user = null;
  }

  var cby_is_admin = !!(cby_admin_user && cby_admin_user.cby_account === '1' && cby_admin_user.cby_level === '管理员');
  if (!cby_is_admin) {
    var cby_gate = document.getElementById('cby_admin_gate');
    cby_gate.hidden = false;
    cby_gate.style.display = 'block';
    document.querySelector('.cby_admin_wrap').style.display = 'none';
    document.getElementById('cby_admin_user_name').textContent = cby_admin_user
      ? (cby_admin_user.cby_nickname || cby_admin_user.cby_account) + '（非管理员）'
      : '未登录';
    return;
  }
  document.getElementById('cby_admin_user_name').textContent = cby_admin_user.cby_nickname + '（' + cby_admin_user.cby_account + '）';

  /* ---------- 工具函数 ---------- */
  function cby_fmt_money(n) {
    return Number(n || 0).toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function cby_tag(text, type) {
    return '<span class="cby_tag cby_tag--' + type + '">' + text + '</span>';
  }

  function cby_status_tag(status) {
    var map = {
      '已支付': 'green', '已完成': 'blue', '待支付': 'orange', '已取消': 'orange',
      '准点': 'green', '已到达': 'green', '飞行中': 'blue', '计划': 'blue',
      '延误': 'orange', '取消': 'orange', '正常': 'green', '晚点': 'orange'
    };
    return cby_tag(status, map[status] || 'blue');
  }

  function cby_type_tag(type) {
    return type === 'flight' ? cby_tag('机票', 'blue') : cby_tag('火车票', 'green');
  }

  function cby_del_btn(type, id) {
    return '<button class="cby_admin_btn cby_admin_btn--danger cby_btn_del" data-type="' + type + '" data-id="' + id + '">删除</button>';
  }

  function cby_post(url, body) {
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Cby-Admin-Id': String(cby_admin_user.cby_id) },
      body: JSON.stringify(body)
    }).then(function (res) { return res.json(); });
  }

  function cby_delete(url) {
    return fetch(url, {
      method: 'DELETE',
      headers: { 'X-Cby-Admin-Id': String(cby_admin_user.cby_id) }
    }).then(function (res) { return res.json(); });
  }

  /* ---------- 侧边栏菜单切换 ---------- */
  document.querySelectorAll('.cby_admin_side__item').forEach(function (item) {
    item.addEventListener('click', function (e) {
      e.preventDefault();
      document.querySelectorAll('.cby_admin_side__item').forEach(function (i) {
        i.classList.remove('cby_admin_side__item--active');
      });
      item.classList.add('cby_admin_side__item--active');
      var panel = item.getAttribute('data-panel');
      document.querySelectorAll('.cby_admin_panel').forEach(function (p) {
        p.style.display = (p.id === 'panel-' + panel) ? 'block' : 'none';
      });

      if (panel === 'flights') cby_load_flights();
      if (panel === 'trains') cby_load_trains();
      if (panel === 'orders') cby_load_orders();
      if (panel === 'users') cby_load_users();
    });
  });

  /* ---------- 仪表盘渲染 ---------- */
  function cby_render_summary(summary) {
    document.getElementById('cby_stat_users').textContent = summary.user_total;
    document.getElementById('cby_stat_flights').textContent = summary.flight_total;
    document.getElementById('cby_stat_orders').textContent = summary.order_total;
    document.getElementById('cby_stat_revenue').textContent = cby_fmt_money(summary.order_revenue);
    document.getElementById('cby_stat_today_orders').textContent = summary.today_orders;
    document.getElementById('cby_stat_today_revenue').textContent = cby_fmt_money(summary.today_revenue);
  }

  function cby_render_trend(trend) {
    var chart = document.getElementById('cby_trend_chart');
    var labels = document.getElementById('cby_trend_labels');
    if (!chart || !labels) return;
    var max = Math.max.apply(null, trend.map(function (t) { return t.count; }).concat([1]));
    chart.innerHTML = trend.map(function (t) {
      var height = Math.max(4, (t.count / max) * 100);
      return '<div class="cby_trend_bar" style="height:' + height + '%" title="' + t.date + '：' + t.count + '单 / ¥' + cby_fmt_money(t.revenue) + '">' +
        '<span class="cby_trend_bar__num">' + t.count + '</span></div>';
    }).join('');
    labels.innerHTML = trend.map(function (t) { return '<span>' + t.label + '</span>'; }).join('');
  }

  var CBY_COLORS = ['#1677ff', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#ec4899', '#84cc16'];

  function cby_render_donut(svgId, legendId, list) {
    var svg = document.getElementById(svgId);
    var legend = document.getElementById(legendId);
    if (!svg || !legend) return;
    var total = list.reduce(function (sum, item) { return sum + item.count; }, 0);
    if (total === 0) {
      svg.innerHTML = '<circle cx="60" cy="60" r="45" fill="none" stroke="#e5e7eb" stroke-width="18"/>';
      legend.innerHTML = '<div class="cby_donut_legend__empty">暂无数据</div>';
      return;
    }
    var offset = 0, radius = 45, circumference = 2 * Math.PI * radius, circles = '';
    list.forEach(function (item, index) {
      var percent = item.count / total;
      var dash = percent * circumference;
      var gap = circumference - dash;
      var color = CBY_COLORS[index % CBY_COLORS.length];
      circles += '<circle cx="60" cy="60" r="' + radius + '" fill="none" stroke="' + color + '" stroke-width="18" ' +
        'stroke-dasharray="' + dash + ' ' + gap + '" stroke-dashoffset="' + (-offset) + '" ' +
        'transform="rotate(-90 60 60)"><title>' + item.status + '：' + item.count + '</title></circle>';
      offset += dash;
    });
    circles += '<text x="60" y="58" text-anchor="middle" font-size="18" font-weight="700" fill="#1f2937">' + total + '</text>';
    circles += '<text x="60" y="74" text-anchor="middle" font-size="10" fill="#6b7280">总计</text>';
    svg.innerHTML = circles;
    legend.innerHTML = list.map(function (item, index) {
      var color = CBY_COLORS[index % CBY_COLORS.length];
      var percent = ((item.count / total) * 100).toFixed(1);
      return '<div class="cby_donut_legend__item">' +
        '<span class="cby_donut_legend__dot" style="background:' + color + '"></span>' +
        '<span class="cby_donut_legend__name">' + item.status + '</span>' +
        '<span class="cby_donut_legend__val">' + item.count + ' (' + percent + '%)</span></div>';
    }).join('');
  }

  function cby_render_top_routes(routes) {
    var box = document.getElementById('cby_top_routes');
    if (!box) return;
    if (!routes.length) {
      box.innerHTML = '<div style="color:#999;text-align:center;padding:20px">暂无数据</div>';
      return;
    }
    var max = Math.max.apply(null, routes.map(function (r) { return r.count; }).concat([1]));
    box.innerHTML = routes.map(function (r, index) {
      var width = (r.count / max) * 100;
      return '<div class="cby_route_item">' +
        '<div class="cby_route_item__head">' +
        '<span class="cby_route_item__rank">' + (index + 1) + '</span>' +
        '<span class="cby_route_item__name">' + r.cby_title + '</span>' +
        '<span class="cby_route_item__count">' + r.count + '单</span></div>' +
        '<div class="cby_route_item__bar"><div class="cby_route_item__fill" style="width:' + width + '%"></div></div></div>';
    }).join('');
  }

  function cby_render_recent_orders(orders) {
    var tbody = document.getElementById('cby_recent_tbody');
    if (!tbody) return;
    if (!orders.length) {
      tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;color:#999">暂无订单</td></tr>';
      return;
    }
    tbody.innerHTML = orders.map(function (o) {
      return '<tr><td>DD' + String(o.cby_id).padStart(6, '0') + '</td>' +
        '<td>' + (o.cby_nickname || '用户' + o.cby_user_id) + '</td>' +
        '<td>' + cby_type_tag(o.cby_type) + '</td><td>' + o.cby_title + '</td>' +
        '<td>' + o.cby_passenger + '</td><td>¥' + cby_fmt_money(o.cby_amount) + '</td>' +
        '<td>' + cby_status_tag(o.cby_status) + '</td><td>' + o.cby_created_at + '</td></tr>';
    }).join('');
  }

  /* ---------- 静态演示兜底：无本地后端时读取数据快照 ---------- */
  var cby_admin_demo = null;
  var cby_admin_is_demo = false;
  var CBY_DEMO_STORE_KEY = 'cby_admin_demo_store_v1';

  function cby_admin_show_demo_tip() {
    if (cby_admin_is_demo) return;
    cby_admin_is_demo = true;
    var cby_tip = document.getElementById('cby_admin_demo_tip');
    if (cby_tip) cby_tip.hidden = false;
  }

  function cby_admin_demo_key(path) {
    if (path.indexOf('/admin/dashboard') >= 0) return 'dashboard';
    if (path.indexOf('/flights') >= 0) return 'flights';
    if (path.indexOf('/trains') >= 0) return 'trains';
    if (path.indexOf('/orders') >= 0) return 'orders';
    return 'users';
  }

  function cby_admin_type_key(type) {
    if (type === 'flight') return 'flights';
    if (type === 'train') return 'trains';
    if (type === 'order') return 'orders';
    return 'users';
  }

  function cby_admin_load_demo() {
    if (cby_admin_demo) return Promise.resolve(cby_admin_demo);
    var cby_src = window.CBY_ADMIN_DEMO || null;
    if (!cby_src) return Promise.reject(new Error('静态数据未加载'));
    cby_admin_demo = JSON.parse(JSON.stringify(cby_src));
    /* 合并浏览器本地已保存的增删结果 */
    try {
      var cby_saved = JSON.parse(localStorage.getItem(CBY_DEMO_STORE_KEY) || 'null');
      if (cby_saved) {
        ['flights', 'trains', 'orders', 'users'].forEach(function (cby_key) {
          if (cby_saved[cby_key] && cby_admin_demo[cby_key]) {
            cby_admin_demo[cby_key] = cby_saved[cby_key];
          }
        });
      }
    } catch (cby_err) {
      console.warn('[cby_admin] 本地演示数据解析失败', cby_err);
    }
    return Promise.resolve(cby_admin_demo);
  }

  /* 把增删结果写入浏览器本地存储 */
  function cby_admin_demo_save() {
    if (!cby_admin_demo) return;
    var cby_data = {};
    ['flights', 'trains', 'orders', 'users'].forEach(function (cby_key) {
      if (cby_admin_demo[cby_key]) {
        cby_data[cby_key] = { list: cby_admin_demo[cby_key].list, total: cby_admin_demo[cby_key].total };
      }
    });
    try {
      localStorage.setItem(CBY_DEMO_STORE_KEY, JSON.stringify(cby_data));
    } catch (cby_err) {
      console.warn('[cby_admin] 本地演示数据保存失败', cby_err);
    }
  }

  /* 统计口径随本地增删实时刷新 */
  function cby_admin_demo_refresh_summary() {
    if (!cby_admin_demo || !cby_admin_demo.dashboard || !cby_admin_demo.dashboard.summary) return;
    var summary = cby_admin_demo.dashboard.summary;
    var orders = (cby_admin_demo.orders || {}).list || [];
    summary.user_total = ((cby_admin_demo.users || {}).list || []).length;
    summary.flight_total = ((cby_admin_demo.flights || {}).list || []).length;
    summary.order_total = orders.length;
    summary.order_revenue = orders.filter(function (o) {
      return o.cby_status === '已支付' || o.cby_status === '已完成';
    }).reduce(function (sum, o) {
      return sum + Number(o.cby_amount || 0);
    }, 0);
  }

  function cby_admin_demo_add(type, body) {
    if (!cby_admin_demo) return { code: 1, msg: '演示数据尚未加载，请刷新页面', data: null };
    var bucket = cby_admin_demo[cby_admin_type_key(type)];
    if (!bucket || !bucket.list) return { code: 1, msg: '演示数据缺失', data: null };

    var maxId = bucket.list.reduce(function (max, row) {
      return Math.max(max, Number(row.cby_id) || 0);
    }, 0);
    var record = Object.assign({ cby_id: maxId + 1 }, body);
    if (!record.cby_created_at) {
      record.cby_created_at = new Date().toISOString().slice(0, 19).replace('T', ' ');
    }
    if (type === 'order' && record.cby_order_no === undefined) {
      record.cby_order_no = 'DEMO' + String(Date.now()).slice(-6);
    }
    bucket.list.unshift(record);
    bucket.total = bucket.list.length;
    cby_admin_demo_save();
    return { code: 0, msg: '已添加到浏览器本地演示数据', data: record };
  }

  function cby_admin_demo_delete(type, id) {
    if (!cby_admin_demo) return { code: 1, msg: '演示数据尚未加载，请刷新页面', data: null };
    var bucket = cby_admin_demo[cby_admin_type_key(type)];
    if (!bucket || !bucket.list) return { code: 1, msg: '演示数据缺失', data: null };

    var before = bucket.list.length;
    bucket.list = bucket.list.filter(function (row) {
      return String(row.cby_id) !== String(id);
    });
    bucket.total = bucket.list.length;
    if (bucket.list.length === before) return { code: 1, msg: '记录不存在', data: null };
    cby_admin_demo_save();
    return { code: 0, msg: '已从浏览器本地演示数据删除', data: { cby_id: id } };
  }

  function cby_admin_api(path) {
    return cby_fetch(path).catch(function (err) {
      return cby_admin_load_demo().then(function (demo) {
        var cby_key = cby_admin_demo_key(path);
        if (!demo || !demo[cby_key]) throw err;
        console.warn('[cby_admin] 接口不可用，改用静态快照：', cby_key);
        cby_admin_show_demo_tip();
        if (cby_key === 'dashboard') cby_admin_demo_refresh_summary();
        return { code: 0, msg: '静态演示数据', data: demo[cby_key] };
      });
    });
  }

  function cby_load_dashboard() {
    var days = document.getElementById('cby_dash_days').value;
    cby_admin_api('/api/admin/dashboard?days=' + days).then(function (json) {
      console.log('[cby_admin] 仪表盘数据：', json);
      if (json.code !== 0) { console.error('[cby_admin] 仪表盘加载失败：', json.msg); return; }
      var data = json.data;
      cby_render_summary(data.summary);
      cby_render_trend(data.trend);
      cby_render_donut('cby_order_donut', 'cby_order_legend', data.order_status);
      cby_render_donut('cby_flight_donut', 'cby_flight_legend', data.flight_status);
      cby_render_top_routes(data.top_routes);
      cby_render_recent_orders(data.recent_orders);
    }).catch(function (err) { console.error('[cby_admin] 仪表盘请求异常：', err); });
  }

  /* ---------- 航班管理 ---------- */
  function cby_load_flights() {
    var tbody = document.getElementById('cby_admin_tbody');
    if (!tbody) return;
    cby_admin_api('/api/flights').then(function (json) {
      console.log('[cby_admin] 航班列表：', json);
      if (json.code !== 0) {
        tbody.innerHTML = '<tr><td colspan="10" style="text-align:center;color:#999">' + json.msg + '</td></tr>';
        return;
      }
      var list = json.data.list;
      if (!list.length) {
        tbody.innerHTML = '<tr><td colspan="10" style="text-align:center;color:#999">暂无航班</td></tr>';
        return;
      }
      tbody.innerHTML = list.map(function (f) {
        return '<tr><td>' + f.cby_id + '</td><td>' + f.cby_flight_no + '</td><td>' + f.cby_airline + '</td>' +
          '<td>' + f.cby_dep_city + ' ' + f.cby_dep_airport + '</td>' +
          '<td>' + f.cby_arr_city + ' ' + f.cby_arr_airport + '</td>' +
          '<td>' + f.cby_dep_time + '<br>' + f.cby_arr_time + '</td>' +
          '<td>¥' + cby_fmt_money(f.cby_price) + '</td>' +
          '<td>' + cby_status_tag(f.cby_status) + '</td>' +
          '<td>' + f.cby_ontime_rate + '%</td>' +
          '<td>' + cby_del_btn('flight', f.cby_id) + '</td></tr>';
      }).join('');
    }).catch(function (err) {
      console.error('[cby_admin] 航班请求异常：', err);
      tbody.innerHTML = '<tr><td colspan="10" style="text-align:center;color:#999">加载失败</td></tr>';
    });
  }

  /* ---------- 火车管理 ---------- */
  function cby_load_trains() {
    var tbody = document.getElementById('cby_trains_tbody');
    if (!tbody) return;
    cby_admin_api('/api/trains').then(function (json) {
      console.log('[cby_admin] 火车列表：', json);
      if (json.code !== 0) {
        tbody.innerHTML = '<tr><td colspan="10" style="text-align:center;color:#999">' + json.msg + '</td></tr>';
        return;
      }
      var list = json.data.list;
      if (!list.length) {
        tbody.innerHTML = '<tr><td colspan="10" style="text-align:center;color:#999">暂无火车</td></tr>';
        return;
      }
      tbody.innerHTML = list.map(function (t) {
        return '<tr><td>' + t.cby_id + '</td><td>' + t.cby_train_no + '</td>' +
          '<td>' + t.cby_dep_city + ' ' + t.cby_dep_station + '</td>' +
          '<td>' + t.cby_arr_city + ' ' + t.cby_arr_station + '</td>' +
          '<td>' + t.cby_dep_time + '<br>' + t.cby_arr_time + '</td>' +
          '<td>' + t.cby_duration + '</td><td>' + t.cby_seat_type + '</td>' +
          '<td>¥' + cby_fmt_money(t.cby_price) + '</td>' +
          '<td>' + cby_status_tag(t.cby_status) + '</td>' +
          '<td>' + cby_del_btn('train', t.cby_id) + '</td></tr>';
      }).join('');
    }).catch(function (err) {
      console.error('[cby_admin] 火车请求异常：', err);
      tbody.innerHTML = '<tr><td colspan="10" style="text-align:center;color:#999">加载失败</td></tr>';
    });
  }

  /* ---------- 订单管理 ---------- */
  function cby_load_orders() {
    var tbody = document.getElementById('cby_orders_tbody');
    if (!tbody) return;
    cby_admin_api('/api/orders').then(function (json) {
      console.log('[cby_admin] 订单列表：', json);
      if (json.code !== 0) {
        tbody.innerHTML = '<tr><td colspan="10" style="text-align:center;color:#999">' + json.msg + '</td></tr>';
        return;
      }
      var list = json.data.list;
      if (!list.length) {
        tbody.innerHTML = '<tr><td colspan="10" style="text-align:center;color:#999">暂无订单</td></tr>';
        return;
      }
      tbody.innerHTML = list.map(function (o) {
        return '<tr><td>' + o.cby_id + '</td><td>' + o.cby_user_id + '</td>' +
          '<td>' + cby_type_tag(o.cby_type) + '</td><td>' + o.cby_ref_id + '</td>' +
          '<td>' + o.cby_title + '</td><td>' + o.cby_passenger + '</td>' +
          '<td>¥' + cby_fmt_money(o.cby_amount) + '</td>' +
          '<td>' + cby_status_tag(o.cby_status) + '</td>' +
          '<td>' + o.cby_created_at + '</td>' +
          '<td>' + cby_del_btn('order', o.cby_id) + '</td></tr>';
      }).join('');
    }).catch(function (err) {
      console.error('[cby_admin] 订单请求异常：', err);
      tbody.innerHTML = '<tr><td colspan="10" style="text-align:center;color:#999">加载失败</td></tr>';
    });
  }

  /* ---------- 用户管理 ---------- */
  function cby_load_users() {
    var tbody = document.getElementById('cby_users_tbody');
    if (!tbody) return;
    cby_admin_api('/api/users').then(function (json) {
      console.log('[cby_admin] 用户列表：', json);
      if (json.code !== 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:#999">' + json.msg + '</td></tr>';
        return;
      }
      var list = json.data.list;
      if (!list.length) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:#999">暂无用户</td></tr>';
        return;
      }
      tbody.innerHTML = list.map(function (u) {
        return '<tr><td>' + u.cby_id + '</td><td>' + u.cby_account + '</td>' +
          '<td>' + u.cby_nickname + '</td><td>' + (u.cby_phone || '-') + '</td>' +
          '<td>' + cby_tag(u.cby_level, 'blue') + '</td><td>' + u.cby_created_at + '</td>' +
          '<td>' + cby_del_btn('user', u.cby_id) + '</td></tr>';
      }).join('');
    }).catch(function (err) {
      console.error('[cby_admin] 用户请求异常：', err);
      tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:#999">加载失败</td></tr>';
    });
  }

  /* ---------- 模态框表单配置 ---------- */
  var CBY_FORMS = {
    flight: {
      title: '添加航班',
      fields: [
        { name: 'cby_flight_no', label: '航班号', placeholder: '如 CA1831' },
        { name: 'cby_airline', label: '航空公司', placeholder: '如 中国国际航空' },
        { name: 'cby_dep_city', label: '出发城市', placeholder: '如 北京' },
        { name: 'cby_arr_city', label: '到达城市', placeholder: '如 上海' },
        { name: 'cby_dep_airport', label: '出发机场', placeholder: '如 首都国际机场T3' },
        { name: 'cby_arr_airport', label: '到达机场', placeholder: '如 虹桥国际机场T2' },
        { name: 'cby_dep_time', label: '起飞时间', type: 'datetime-local' },
        { name: 'cby_arr_time', label: '到达时间', type: 'datetime-local' },
        { name: 'cby_price', label: '票价', type: 'number', placeholder: '如 1280' },
        { name: 'cby_status', label: '状态', type: 'select', options: ['计划', '飞行中', '已到达', '延误', '取消'] },
        { name: 'cby_ontime_rate', label: '准点率(%)', type: 'number', placeholder: '如 92.5' }
      ]
    },
    train: {
      title: '添加火车',
      fields: [
        { name: 'cby_train_no', label: '车次号', placeholder: '如 G1' },
        { name: 'cby_dep_city', label: '出发城市', placeholder: '如 北京' },
        { name: 'cby_arr_city', label: '到达城市', placeholder: '如 上海' },
        { name: 'cby_dep_station', label: '出发车站', placeholder: '如 北京南站' },
        { name: 'cby_arr_station', label: '到达车站', placeholder: '如 上海虹桥站' },
        { name: 'cby_dep_time', label: '发车时间', type: 'datetime-local' },
        { name: 'cby_arr_time', label: '到达时间', type: 'datetime-local' },
        { name: 'cby_duration', label: '历时', placeholder: '如 4小时29分' },
        { name: 'cby_seat_type', label: '席别', type: 'select', options: ['二等座', '一等座', '商务座', '硬卧', '软卧'] },
        { name: 'cby_price', label: '票价', type: 'number', placeholder: '如 626' },
        { name: 'cby_status', label: '状态', type: 'select', options: ['正常', '晚点', '停运'] }
      ]
    },
    order: {
      title: '添加订单',
      fields: [
        { name: 'cby_user_id', label: '用户ID', type: 'number', placeholder: '如 1' },
        { name: 'cby_type', label: '订单类型', type: 'select', options: ['flight', 'train'] },
        { name: 'cby_ref_id', label: '航班/车次ID', type: 'number', placeholder: '如 1' },
        { name: 'cby_title', label: '订单标题', placeholder: '如 北京 → 上海 CA1831' },
        { name: 'cby_passenger', label: '乘客姓名', placeholder: '如 曹炳宇' },
        { name: 'cby_id_card', label: '证件号码', placeholder: '如 110101199801013456' },
        { name: 'cby_amount', label: '订单金额', type: 'number', placeholder: '如 1280' },
        { name: 'cby_status', label: '订单状态', type: 'select', options: ['待支付', '已支付', '已完成', '已取消'] }
      ]
    },
    user: {
      title: '添加用户',
      fields: [
        { name: 'cby_account', label: '登录账号', placeholder: '如 caobingyu' },
        { name: 'cby_password', label: '登录密码', type: 'password', placeholder: '如 123456' },
        { name: 'cby_nickname', label: '用户昵称', placeholder: '如 曹炳宇' },
        { name: 'cby_phone', label: '手机号', placeholder: '如 13800138001' },
        { name: 'cby_level', label: '会员等级', type: 'select', options: ['普通会员', '白银会员', '黄金会员', '白金会员'] }
      ]
    }
  };

  var cby_current_type = null;
  var cby_modal_mask = document.getElementById('cby_modal_mask');
  var cby_modal_form = document.getElementById('cby_modal_form');

  function cby_open_modal(type) {
    cby_current_type = type;
    var config = CBY_FORMS[type];
    document.getElementById('cby_modal_title').textContent = config.title;
    cby_modal_form.innerHTML = config.fields.map(function (f) {
      var input;
      if (f.type === 'select') {
        input = '<select name="' + f.name + '" class="cby_form_input">' +
          f.options.map(function (o) { return '<option value="' + o + '">' + o + '</option>'; }).join('') +
          '</select>';
      } else {
        input = '<input name="' + f.name + '" type="' + (f.type || 'text') + '" class="cby_form_input" placeholder="' + (f.placeholder || '') + '">';
      }
      return '<div class="cby_form_row"><label class="cby_form_label">' + f.label + '</label>' + input + '</div>';
    }).join('');
    cby_modal_mask.style.display = 'flex';
  }

  function cby_close_modal() {
    cby_modal_mask.style.display = 'none';
    cby_current_type = null;
  }

  function cby_submit_modal() {
    if (!cby_current_type) return;
    var config = CBY_FORMS[cby_current_type];
    var body = {};
    var valid = true;

    config.fields.forEach(function (f) {
      var el = cby_modal_form.querySelector('[name="' + f.name + '"]');
      var val = el.value.trim();
      if (f.type === 'datetime-local' && val) {
        val = val.replace('T', ' ') + ':00';
      }
      if (f.type === 'number' && val) {
        val = Number(val);
      }
      body[f.name] = val;
    });

    // 简单必填校验
    config.fields.forEach(function (f) {
      if (f.name !== 'cby_phone' && f.name !== 'cby_ontime_rate' && !body[f.name] && body[f.name] !== 0) {
        valid = false;
      }
    });

    if (!valid) {
      cby_toast('请填写完整信息');
      return;
    }

    var url = '/api/' + (cby_current_type === 'flight' ? 'flights' : cby_current_type === 'train' ? 'trains' : cby_current_type === 'order' ? 'orders' : 'users');

    /* 静态演示环境：写入浏览器本地数据 */
    if (cby_admin_is_demo) {
      var demo_res = cby_admin_demo_add(cby_current_type, body);
      console.log('[cby_admin] 本地演示添加：', demo_res);
      cby_toast(demo_res.msg);
      if (demo_res.code === 0) {
        cby_close_modal();
        cby_reload_current();
        cby_load_dashboard();
      }
      return;
    }

    cby_post(url, body).then(function (json) {
      console.log('[cby_admin] 添加结果：', json);
      if (json.code === 0) {
        cby_toast(json.msg);
        cby_close_modal();
        cby_reload_current();
        cby_load_dashboard();
      } else {
        cby_toast(json.msg || '添加失败');
      }
    }).catch(function (err) {
      console.error('[cby_admin] 添加异常：', err);
      cby_toast('添加失败');
    });
  }

  function cby_reload_current() {
    var active = document.querySelector('.cby_admin_side__item--active');
    if (!active) return;
    var panel = active.getAttribute('data-panel');
    if (panel === 'flights') cby_load_flights();
    if (panel === 'trains') cby_load_trains();
    if (panel === 'orders') cby_load_orders();
    if (panel === 'users') cby_load_users();
  }

  /* ---------- 删除操作 ---------- */
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.cby_btn_del');
    if (!btn) return;
    var type = btn.getAttribute('data-type');
    var id = btn.getAttribute('data-id');
    var nameMap = { flight: '航班', train: '火车', order: '订单', user: '用户' };
    if (!confirm('确定要删除该' + nameMap[type] + '吗？')) return;

    /* 静态演示环境：从浏览器本地数据删除 */
    if (cby_admin_is_demo) {
      var demo_res = cby_admin_demo_delete(type, id);
      console.log('[cby_admin] 本地演示删除：', demo_res);
      cby_toast(demo_res.msg);
      if (demo_res.code === 0) {
        cby_reload_current();
        cby_load_dashboard();
      }
      return;
    }

    var url = '/api/' + (type === 'flight' ? 'flights' : type === 'train' ? 'trains' : type === 'order' ? 'orders' : 'users') + '/' + id;
    cby_delete(url).then(function (json) {
      console.log('[cby_admin] 删除结果：', json);
      if (json.code === 0) {
        cby_toast(json.msg);
        cby_reload_current();
        cby_load_dashboard();
      } else {
        cby_toast(json.msg || '删除失败');
      }
    }).catch(function (err) {
      console.error('[cby_admin] 删除异常：', err);
      cby_toast('删除失败');
    });
  });

  /* ---------- 事件绑定 ---------- */
  document.querySelectorAll('.cby_admin_btn--add').forEach(function (btn) {
    btn.addEventListener('click', function () {
      cby_open_modal(btn.getAttribute('data-type'));
    });
  });

  document.getElementById('cby_modal_close').addEventListener('click', cby_close_modal);
  document.getElementById('cby_modal_cancel').addEventListener('click', cby_close_modal);
  document.getElementById('cby_modal_submit').addEventListener('click', cby_submit_modal);
  cby_modal_mask.addEventListener('click', function (e) {
    if (e.target === cby_modal_mask) cby_close_modal();
  });

  document.getElementById('cby_dash_refresh').addEventListener('click', cby_load_dashboard);
  document.getElementById('cby_dash_days').addEventListener('change', cby_load_dashboard);

  /* 重置浏览器本地演示数据 */
  var cby_demo_reset_btn = document.getElementById('cby_admin_demo_reset');
  if (cby_demo_reset_btn) {
    cby_demo_reset_btn.addEventListener('click', function () {
      if (!confirm('确定要还原为初始演示数据吗？本机浏览器的增删记录将被清除。')) return;
      try { localStorage.removeItem(CBY_DEMO_STORE_KEY); } catch (cby_err) {}
      cby_admin_demo = null;
      cby_toast('已还原初始演示数据');
      cby_reload_current();
      cby_load_dashboard();
    });
  }

  cby_load_dashboard();
});
