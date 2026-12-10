/*
 * 姓名：曹炳宇 | 学号：24002120309 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
 * 说明：用户与登录控制器
 */
const cby_user_model = require('../models/cby_user_model');

async function cby_get_users(req, res, next) {
  try {
    const cby_users = await cby_user_model.cby_find_all_users();
    res.json({ code: 0, msg: '获取用户列表成功', data: { list: cby_users, total: cby_users.length } });
  } catch (cby_err) {
    next(cby_err);
  }
}

async function cby_login(req, res, next) {
  try {
    const { account, password } = req.body || {};
    if (!account || !password) {
      return res.json({ code: 1, msg: '账号和密码不能为空', data: null });
    }

    const cby_user = await cby_user_model.cby_find_user_by_account(String(account).trim());
    if (!cby_user || cby_user.cby_password !== String(password)) {
      return res.json({ code: 1, msg: '账号或密码错误', data: null });
    }

    const cby_user_info = { ...cby_user };
    delete cby_user_info.cby_password;
    res.json({ code: 0, msg: '登录成功', data: cby_user_info });
  } catch (cby_err) {
    next(cby_err);
  }
}

async function cby_create_user(req, res, next) {
  try {
    const cby_body = req.body || {};
    if (!cby_body.cby_account || !cby_body.cby_password || !cby_body.cby_nickname) {
      return res.json({ code: 1, msg: '账号、密码、昵称不能为空', data: null });
    }
    const cby_exist = await cby_user_model.cby_find_user_by_account(String(cby_body.cby_account).trim());
    if (cby_exist) {
      return res.json({ code: 1, msg: '账号已存在', data: null });
    }

    const cby_user = await cby_user_model.cby_create_user({
      cby_account: String(cby_body.cby_account).trim(),
      cby_password: String(cby_body.cby_password),
      cby_nickname: String(cby_body.cby_nickname).trim(),
      cby_phone: cby_body.cby_phone ? String(cby_body.cby_phone).trim() : null,
      cby_level: cby_body.cby_level || '普通会员'
    });
    res.json({ code: 0, msg: '用户添加成功', data: cby_user });
  } catch (cby_err) {
    next(cby_err);
  }
}

async function cby_delete_user(req, res, next) {
  try {
    const cby_id = Number(req.params.id);
    if (!Number.isInteger(cby_id) || cby_id <= 0) {
      return res.json({ code: 1, msg: '用户ID不合法', data: null });
    }
    const cby_ok = await cby_user_model.cby_delete_user(cby_id);
    if (!cby_ok) {
      return res.json({ code: 1, msg: '用户不存在', data: null });
    }
    res.json({ code: 0, msg: '用户删除成功', data: { cby_id } });
  } catch (cby_err) {
    next(cby_err);
  }
}

async function cby_reset_password(req, res, next) {
  try {
    const cby_body = req.body || {};
    const cby_account = String(cby_body.cby_account || '').trim();
    const cby_phone = String(cby_body.cby_phone || '').trim();
    const cby_new_password = String(cby_body.cby_new_password || '');

    if (!cby_account || !cby_phone || !cby_new_password) {
      return res.json({ code: 1, msg: '账号、手机号、新密码不能为空', data: null });
    }
    if (!/^1\d{10}$/.test(cby_phone)) {
      return res.json({ code: 1, msg: '手机号格式不正确', data: null });
    }
    if (cby_new_password.length < 6) {
      return res.json({ code: 1, msg: '新密码不少于6位', data: null });
    }

    const cby_user = await cby_user_model.cby_find_user_by_account(cby_account);
    if (!cby_user) {
      return res.json({ code: 1, msg: '账号不存在', data: null });
    }
    if (String(cby_user.cby_phone || '') !== cby_phone) {
      return res.json({ code: 1, msg: '手机号与账号不匹配', data: null });
    }

    await cby_user_model.cby_update_user_password(cby_user.cby_id, cby_new_password);
    res.json({ code: 0, msg: '密码重置成功，请重新登录', data: { cby_account } });
  } catch (cby_err) {
    next(cby_err);
  }
}

module.exports = {
  cby_get_users,
  cby_login,
  cby_create_user,
  cby_delete_user,
  cby_reset_password
};
