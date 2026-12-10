/*
 * 姓名：曹炳宇 | 学号：24002120309 | 时间：2026-12-05 | 大模型：DeepSeek-V4.1-Flash
 * 说明：大模型调用服务（OpenAI 兼容接口），API Key 只从 backend/.env 读取
 */

function cby_get_config() {
  return {
    cby_key: (process.env.LLM_API_KEY || '').trim(),
    cby_base: (process.env.LLM_BASE_URL || 'https://api.siliconflow.cn/v1').replace(/\/+$/, ''),
    cby_model: (process.env.LLM_MODEL || 'Qwen/Qwen2.5-7B-Instruct').trim()
  };
}

async function cby_chat_completion(cby_messages) {
  const cby_cfg = cby_get_config();
  if (!cby_cfg.cby_key) {
    return { cby_ok: false, cby_reason: '未配置 LLM_API_KEY', cby_model: cby_cfg.cby_model };
  }

  const cby_controller = new AbortController();
  const cby_timer = setTimeout(function () { cby_controller.abort(); }, 30000);
  try {
    const cby_resp = await fetch(cby_cfg.cby_base + '/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + cby_cfg.cby_key
      },
      body: JSON.stringify({
        model: cby_cfg.cby_model,
        messages: cby_messages,
        temperature: 0.2,
        max_tokens: 500,
        stream: false
      }),
      signal: cby_controller.signal
    });
    const cby_text = await cby_resp.text();
    let cby_json = null;
    try { cby_json = JSON.parse(cby_text); } catch (cby_err) { cby_json = null; }

    if (!cby_resp.ok) {
      const cby_detail = cby_json && cby_json.error && cby_json.error.message
        ? cby_json.error.message
        : String(cby_text || '').slice(0, 200);
      return { cby_ok: false, cby_reason: 'HTTP ' + cby_resp.status + ' ' + cby_detail, cby_model: cby_cfg.cby_model };
    }

    const cby_answer = cby_json && cby_json.choices && cby_json.choices[0] && cby_json.choices[0].message
      ? cby_json.choices[0].message.content
      : '';
    if (!cby_answer) {
      return { cby_ok: false, cby_reason: '模型返回内容为空', cby_model: cby_cfg.cby_model };
    }
    return { cby_ok: true, cby_answer: String(cby_answer).trim(), cby_model: cby_cfg.cby_model };
  } catch (cby_err) {
    const cby_reason = cby_err && cby_err.name === 'AbortError' ? '请求超时（30 秒）' : (cby_err && cby_err.message);
    return { cby_ok: false, cby_reason: cby_reason || '网络请求失败', cby_model: cby_cfg.cby_model };
  } finally {
    clearTimeout(cby_timer);
  }
}

module.exports = {
  cby_get_config,
  cby_chat_completion
};
