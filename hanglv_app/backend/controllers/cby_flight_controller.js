/*
 * 姓名：曹炳宇 | 学号：24002120309 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
 * 说明：航班控制器
 */
const cby_flight_model = require('../models/cby_flight_model');

async function cby_get_flights(req, res, next) {
  try {
    const cby_flights = await cby_flight_model.cby_find_flights({
      cby_status: req.query.cby_status,
      cby_dep_city: req.query.cby_dep_city
    });
    res.json({ code: 0, msg: '获取航班列表成功', data: { list: cby_flights, total: cby_flights.length } });
  } catch (cby_err) {
    next(cby_err);
  }
}

async function cby_get_flight_detail(req, res, next) {
  try {
    const cby_id = Number(req.params.id);
    if (!Number.isInteger(cby_id) || cby_id <= 0) {
      return res.json({ code: 1, msg: '航班ID不合法', data: null });
    }

    const cby_flight = await cby_flight_model.cby_find_flight_by_id(cby_id);
    if (!cby_flight) {
      return res.json({ code: 1, msg: '航班不存在', data: null });
    }
    res.json({ code: 0, msg: '获取航班详情成功', data: cby_flight });
  } catch (cby_err) {
    next(cby_err);
  }
}

async function cby_create_flight(req, res, next) {
  try {
    const cby_body = req.body || {};
    const cby_required = ['cby_flight_no', 'cby_airline', 'cby_dep_city', 'cby_arr_city', 'cby_dep_airport', 'cby_arr_airport', 'cby_dep_time', 'cby_arr_time'];
    for (const cby_field of cby_required) {
      if (!cby_body[cby_field]) {
        return res.json({ code: 1, msg: '缺少必填字段：' + cby_field, data: null });
      }
    }
    const cby_price = Number(cby_body.cby_price);
    if (!Number.isFinite(cby_price) || cby_price < 0) {
      return res.json({ code: 1, msg: '票价不合法', data: null });
    }
    const cby_ontime_rate = cby_body.cby_ontime_rate !== undefined ? Number(cby_body.cby_ontime_rate) : 100;
    if (!Number.isFinite(cby_ontime_rate) || cby_ontime_rate < 0 || cby_ontime_rate > 100) {
      return res.json({ code: 1, msg: '准点率不合法', data: null });
    }

    const cby_flight = await cby_flight_model.cby_create_flight({
      cby_flight_no: String(cby_body.cby_flight_no).trim(),
      cby_airline: String(cby_body.cby_airline).trim(),
      cby_dep_city: String(cby_body.cby_dep_city).trim(),
      cby_arr_city: String(cby_body.cby_arr_city).trim(),
      cby_dep_airport: String(cby_body.cby_dep_airport).trim(),
      cby_arr_airport: String(cby_body.cby_arr_airport).trim(),
      cby_dep_time: cby_body.cby_dep_time,
      cby_arr_time: cby_body.cby_arr_time,
      cby_status: cby_body.cby_status || '计划',
      cby_price,
      cby_ontime_rate
    });
    res.json({ code: 0, msg: '航班添加成功', data: cby_flight });
  } catch (cby_err) {
    next(cby_err);
  }
}

async function cby_delete_flight(req, res, next) {
  try {
    const cby_id = Number(req.params.id);
    if (!Number.isInteger(cby_id) || cby_id <= 0) {
      return res.json({ code: 1, msg: '航班ID不合法', data: null });
    }
    const cby_ok = await cby_flight_model.cby_delete_flight(cby_id);
    if (!cby_ok) {
      return res.json({ code: 1, msg: '航班不存在', data: null });
    }
    res.json({ code: 0, msg: '航班删除成功', data: { cby_id } });
  } catch (cby_err) {
    next(cby_err);
  }
}

module.exports = {
  cby_get_flights,
  cby_get_flight_detail,
  cby_create_flight,
  cby_delete_flight
};
