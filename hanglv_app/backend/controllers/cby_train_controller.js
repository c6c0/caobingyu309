/*
 * 姓名：曹炳宇 | 学号：24002120309 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
 * 说明：火车控制器
 */
const cby_train_model = require('../models/cby_train_model');

async function cby_get_trains(req, res, next) {
  try {
    const cby_trains = await cby_train_model.cby_find_trains();
    res.json({ code: 0, msg: '获取火车列表成功', data: { list: cby_trains, total: cby_trains.length } });
  } catch (cby_err) {
    next(cby_err);
  }
}

async function cby_create_train(req, res, next) {
  try {
    const cby_body = req.body || {};
    const cby_required = ['cby_train_no', 'cby_dep_city', 'cby_arr_city', 'cby_dep_station', 'cby_arr_station', 'cby_dep_time', 'cby_arr_time', 'cby_duration'];
    for (const cby_field of cby_required) {
      if (!cby_body[cby_field]) {
        return res.json({ code: 1, msg: '缺少必填字段：' + cby_field, data: null });
      }
    }
    const cby_price = Number(cby_body.cby_price);
    if (!Number.isFinite(cby_price) || cby_price < 0) {
      return res.json({ code: 1, msg: '票价不合法', data: null });
    }

    const cby_train = await cby_train_model.cby_create_train({
      cby_train_no: String(cby_body.cby_train_no).trim(),
      cby_dep_city: String(cby_body.cby_dep_city).trim(),
      cby_arr_city: String(cby_body.cby_arr_city).trim(),
      cby_dep_station: String(cby_body.cby_dep_station).trim(),
      cby_arr_station: String(cby_body.cby_arr_station).trim(),
      cby_dep_time: cby_body.cby_dep_time,
      cby_arr_time: cby_body.cby_arr_time,
      cby_duration: String(cby_body.cby_duration).trim(),
      cby_seat_type: cby_body.cby_seat_type || '二等座',
      cby_price,
      cby_status: cby_body.cby_status || '正常'
    });
    res.json({ code: 0, msg: '火车添加成功', data: cby_train });
  } catch (cby_err) {
    next(cby_err);
  }
}

async function cby_delete_train(req, res, next) {
  try {
    const cby_id = Number(req.params.id);
    if (!Number.isInteger(cby_id) || cby_id <= 0) {
      return res.json({ code: 1, msg: '车次ID不合法', data: null });
    }
    const cby_ok = await cby_train_model.cby_delete_train(cby_id);
    if (!cby_ok) {
      return res.json({ code: 1, msg: '车次不存在', data: null });
    }
    res.json({ code: 0, msg: '火车删除成功', data: { cby_id } });
  } catch (cby_err) {
    next(cby_err);
  }
}

module.exports = {
  cby_get_trains,
  cby_create_train,
  cby_delete_train
};
