/* 姓名：曹炳宇 | 学号：24002120309 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash */
/* =========================================================
 * 航班列表页 JS - caobingyu
 * 效果：fetch 渲染航班、筛选 tab、按价格/时间排序
 * ========================================================= */
document.addEventListener('DOMContentLoaded', function () {
  var listBox = document.getElementById('cby_flight_list');
  if (!listBox) return;

  var allFlights = [];

  // 从 URL 读取出发/到达城市
  var params = new URLSearchParams(location.search);
  var from = params.get('from') || '北京';
  var to   = params.get('to')   || '上海';
  var titleEl = document.getElementById('cby_route_title');
  if (titleEl) titleEl.textContent = from + ' → ' + to;

  /* ---------- 效果7：优先读取后端接口 /api/flights，失败时回退本地数据 ---------- */
  var cby_apiUrl = (location.protocol === 'file:' || location.port !== '8309')
    ? 'http://127.0.0.1:8309/api/flights'
    : '/api/flights';

  function cby_toHHMM(str) {
    if (!str) { return '--:--'; }
    var s = String(str);
    if (s.indexOf(' ') > -1) { s = s.split(' ')[1]; }
    return s.slice(0, 5);
  }

  // 后端字段（cby_ 前缀）转换为页面渲染结构
  function cby_mapFlight(f) {
    var dep = cby_toHHMM(f.cby_dep_time);
    var arr = cby_toHHMM(f.cby_arr_time);
    var dur = '--';
    if (dep !== '--:--' && arr !== '--:--') {
      var d1 = Number(dep.split(':')[0]) * 60 + Number(dep.split(':')[1]);
      var d2 = Number(arr.split(':')[0]) * 60 + Number(arr.split(':')[1]);
      if (d2 < d1) { d2 += 24 * 60; }
      dur = Math.floor((d2 - d1) / 60) + 'h' + ((d2 - d1) % 60) + 'm';
    }
    return {
      id: f.cby_flight_no,
      airline: f.cby_airline,
      fromCity: f.cby_dep_city,
      fromAirport: f.cby_dep_airport,
      fromTime: dep,
      toCity: f.cby_arr_city,
      toAirport: f.cby_arr_airport,
      toTime: arr,
      duration: dur,
      price: f.cby_price,
      discount: '经济舱',
      status: f.cby_status
    };
  }

  cby_fetch(cby_apiUrl).then(function (json) {
    console.log('[航班列表] 接口返回', json);
    var cby_list = (json && json.data && (json.data.list || json.data)) || [];
    if (json && json.code === 0 && cby_list.length) {
      allFlights = cby_list.map(cby_mapFlight);
    } else {
      throw new Error(json && json.msg ? json.msg : '接口数据为空');
    }
  }).catch(function (err) {
    console.error('[航班列表] 接口不可用，改用本地数据', err);
    return cby_fetch('data/flights.json').then(function (json) {
      allFlights = json.data || [];
    });
  }).then(function () {
    cby_render(allFlights);
  });

  function cby_render(list) {
    if (!list.length) {
      listBox.innerHTML = '<div class="cby_card cby_center">暂无符合条件的航班</div>';
      return;
    }
    listBox.innerHTML = list.map(function (f) {
      var statusTag = f.status === '准点'
        ? '<span class="cby_tag cby_tag--green">准点</span>'
        : '<span class="cby_tag cby_tag--orange">' + f.status + '</span>';
      return '<a class="cby_flight cby_fadein" href="flight_detail.html?id=' + f.id + '">' +
        '<div class="cby_flight__times">' +
          '<div class="cby_flight__time">' + f.fromTime + '</div>' +
          '<div class="cby_flight__city">' + f.fromCity + ' ' + f.fromAirport + '</div>' +
        '</div>' +
        '<div class="cby_flight__route">' +
          '<div>' + f.airline + ' ' + f.id + '</div>' +
          '<div class="cby_flight__line"></div>' +
          '<div>时长 ' + f.duration + '</div>' +
        '</div>' +
        '<div class="cby_flight__times">' +
          '<div class="cby_flight__time">' + f.toTime + '</div>' +
          '<div class="cby_flight__city">' + f.toCity + ' ' + f.toAirport + '</div>' +
        '</div>' +
        '<div class="cby_flight__price">' +
          '<strong>¥' + f.price + '</strong>' +
          '<span>' + f.discount + '</span>' +
          statusTag +
        '</div>' +
      '</a>';
    }).join('');
  }

  /* ---------- 效果8：筛选 tab（仅看直飞/低价） ---------- */
  document.querySelectorAll('.cby_filter__item').forEach(function (tab) {
    tab.addEventListener('click', function () {
      document.querySelectorAll('.cby_filter__item').forEach(function (t) {
        t.classList.remove('cby_filter__item--active');
      });
      tab.classList.add('cby_filter__item--active');
      var type = tab.getAttribute('data-type');
      if (type === 'cheap') {
        cby_render(allFlights.slice().sort(function (a, b) { return a.price - b.price; }));
      } else if (type === 'morning') {
        cby_render(allFlights.filter(function (f) { return f.fromTime < '12:00'; }));
      } else {
        cby_render(allFlights);
      }
    });
  });
});
