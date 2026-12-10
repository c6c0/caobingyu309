/*
 * 姓名：曹炳宇 | 学号：24002120309 | 时间：2026-12-05 | 大模型：DeepSeek-V4.1-Flash
 * 说明：智能客服知识库控制器，负责上传、列表、删除与基于知识库的 LLM 问答
 */
const cby_kb_model = require('../models/cby_kb_model');
const cby_llm_service = require('../services/cby_llm_service');

const CBY_MAX_KB_SIZE = 300 * 1024;
const CBY_LOCAL_FALLBACK = '您好，暂时没有检索到相关信息，您可以换个说法，或输入“转人工”联系人工客服。';

/* 未配置大模型时，用最相关知识片段生成简洁回复 */
function cby_local_answer(cby_source) {
  if (!cby_source) return CBY_LOCAL_FALLBACK;
  const cby_text = String(cby_source.cby_text || '')
    .replace(/^【[^】]+】\s*/, '')
    .replace(/^#{1,6}\s+[^\n]*\n/, '')
    .trim();
  return '您好，' + cby_text;
}

function cby_doc_summary(cby_doc) {
  return {
    cby_id: cby_doc.cby_id,
    cby_name: cby_doc.cby_name,
    cby_chunks: Array.isArray(cby_doc.cby_chunks) ? cby_doc.cby_chunks.length : cby_doc.cby_chunks,
    cby_size: cby_doc.cby_size,
    cby_created_at: cby_doc.cby_created_at
  };
}

function cby_upload_doc(req, res, next) {
  try {
    const cby_name = String(req.body.name || '').trim();
    const cby_content = String(req.body.content || '');
    if (!/\.(txt|md|markdown)$/i.test(cby_name)) {
      return res.json({ code: 1, msg: '仅支持 TXT / Markdown 文件', data: null });
    }
    if (!cby_content.trim()) {
      return res.json({ code: 1, msg: '文件内容不能为空', data: null });
    }
    if (Buffer.byteLength(cby_content, 'utf8') > CBY_MAX_KB_SIZE) {
      return res.json({ code: 1, msg: '文件不能超过 300KB', data: null });
    }

    const cby_doc = cby_kb_model.cby_add_doc(cby_name, cby_content.replace(/^\uFEFF/, ''));
    if (!cby_doc) {
      return res.json({ code: 1, msg: '未解析到有效知识片段', data: null });
    }
    console.log('[cby_kb] 上传知识库：' + cby_doc.cby_name + '，分段数 ' + cby_doc.cby_chunks.length);
    res.json({ code: 0, msg: '知识库上传成功', data: cby_doc_summary(cby_doc) });
  } catch (cby_err) {
    next(cby_err);
  }
}

function cby_get_docs(req, res, next) {
  try {
    const cby_list = cby_kb_model.cby_list_docs();
    res.json({ code: 0, msg: '获取知识库文档成功', data: { list: cby_list, total: cby_list.length } });
  } catch (cby_err) {
    next(cby_err);
  }
}

function cby_delete_doc(req, res, next) {
  try {
    const cby_ok = cby_kb_model.cby_delete_doc(req.params.id);
    if (!cby_ok) {
      return res.json({ code: 1, msg: '知识库文档不存在', data: null });
    }
    res.json({ code: 0, msg: '知识库文档已删除', data: { cby_id: req.params.id } });
  } catch (cby_err) {
    next(cby_err);
  }
}

function cby_build_prompt(cby_question, cby_sources) {
  const cby_kb_text = cby_sources.length
    ? cby_sources.map(function (cby_item, cby_index) {
        return '片段' + (cby_index + 1) + '（' + cby_item.cby_doc_name + '）：' + cby_item.cby_text;
      }).join('\n\n')
    : '（本次未检索到相关知识库片段）';

  return '你是“航旅纵横 App”的智能客服小横，请严格依据下面的知识库片段回答用户问题，不要编造知识库以外的政策。\n'
    + '如果知识库片段无法回答问题，请礼貌说明暂未查到，并建议用户输入“转人工”联系人工客服。\n'
    + '回答要求：中文、简洁分点、不超过 120 字。\n\n'
    + '【知识库片段】\n' + cby_kb_text + '\n\n'
    + '【用户问题】\n' + cby_question;
}

async function cby_chat(req, res, next) {
  try {
    const cby_question = String(req.body.question || '').trim();
    if (!cby_question) {
      return res.json({ code: 1, msg: '问题不能为空', data: null });
    }

    const cby_sources = cby_kb_model.cby_search(cby_question, 3);
    const cby_prompt = cby_build_prompt(cby_question, cby_sources);

    const cby_messages = [{
      role: 'system',
      content: '你是航旅纵横 App 的智能客服小横，只依据提供的知识库片段回答，不编造政策。'
    }];
    const cby_history = Array.isArray(req.body.history) ? req.body.history.slice(-4) : [];
    cby_history.forEach(function (cby_item) {
      if (cby_item && cby_item.content) {
        cby_messages.push({
          role: cby_item.role === 'user' ? 'user' : 'assistant',
          content: String(cby_item.content).slice(0, 500)
        });
      }
    });
    cby_messages.push({ role: 'user', content: cby_prompt });

    const cby_result = await cby_llm_service.cby_chat_completion(cby_messages);
    let cby_answer;
    let cby_mode;
    if (cby_result.cby_ok) {
      cby_answer = cby_result.cby_answer;
      cby_mode = 'llm';
    } else {
      cby_answer = cby_sources.length ? cby_local_answer(cby_sources[0]) : CBY_LOCAL_FALLBACK;
      cby_mode = 'local';
    }

    console.log('\n[cby_llm] 发送给 LLM 的提示词：\n' + cby_prompt);
    console.log('\n[cby_llm] LLM 返回内容：\n' + cby_answer);
    if (!cby_result.cby_ok) {
      console.error('[cby_llm] 调用失败，已使用本地知识库兜底：' + cby_result.cby_reason);
    }

    res.json({
      code: 0,
      msg: cby_mode === 'llm' ? '大模型问答完成' : '本地知识库问答完成',
      data: {
        answer: cby_answer,
        prompt: cby_prompt,
        mode: cby_mode,
        model: cby_result.cby_model,
        llm_error: cby_result.cby_ok ? null : cby_result.cby_reason,
        sources: cby_sources.map(function (cby_item) {
          return {
            cby_doc_name: cby_item.cby_doc_name,
            cby_index: cby_item.cby_index,
            cby_score: cby_item.cby_score,
            cby_text: cby_item.cby_text
          };
        })
      }
    });
  } catch (cby_err) {
    next(cby_err);
  }
}

module.exports = {
  cby_upload_doc,
  cby_get_docs,
  cby_delete_doc,
  cby_chat
};
