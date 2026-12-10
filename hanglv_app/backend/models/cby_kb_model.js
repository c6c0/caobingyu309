/*
 * 姓名：曹炳宇 | 学号：24002120309 | 时间：2026-12-05 | 大模型：DeepSeek-V4.1-Flash
 * 说明：智能客服知识库数据层，负责文档保存、分段与关键词检索
 */
const fs = require('fs');
const path = require('path');

const cby_data_dir = path.join(__dirname, '..', 'cby_kb_data');
const cby_data_file = path.join(cby_data_dir, 'cby_kb_docs.json');

function cby_ensure_dir() {
  if (!fs.existsSync(cby_data_dir)) {
    fs.mkdirSync(cby_data_dir, { recursive: true });
  }
}

function cby_read_docs() {
  cby_ensure_dir();
  if (!fs.existsSync(cby_data_file)) return [];
  try {
    const cby_raw = fs.readFileSync(cby_data_file, 'utf8');
    const cby_list = JSON.parse(cby_raw);
    return Array.isArray(cby_list) ? cby_list : [];
  } catch (cby_err) {
    console.error('[cby_kb] 读取知识库失败：', cby_err.message);
    return [];
  }
}

function cby_write_docs(cby_list) {
  cby_ensure_dir();
  fs.writeFileSync(cby_data_file, JSON.stringify(cby_list, null, 2), 'utf8');
}

/* 按空行分段；过短段落与下一段合并，超长段落按句号切分 */
function cby_split_chunks(cby_content) {
  const cby_text = String(cby_content || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
  if (!cby_text) return [];
  const cby_blocks = cby_text.split(/\n\s*\n+/).map(function (s) { return s.trim(); }).filter(Boolean);
  const cby_chunks = [];
  let cby_buffer = '';
  cby_blocks.forEach(function (cby_block) {
    if (cby_block.length > 500) {
      if (cby_buffer) { cby_chunks.push(cby_buffer); cby_buffer = ''; }
      const cby_sentences = cby_block.split(/(?<=[。！？；])/);
      let cby_part = '';
      cby_sentences.forEach(function (cby_sentence) {
        if ((cby_part + cby_sentence).length > 500) {
          if (cby_part) cby_chunks.push(cby_part.trim());
          cby_part = cby_sentence;
        } else {
          cby_part += cby_sentence;
        }
      });
      if (cby_part.trim()) cby_chunks.push(cby_part.trim());
      return;
    }
    if (cby_block.length < 30) {
      cby_buffer = cby_buffer ? (cby_buffer + '\n' + cby_block) : cby_block;
      if (cby_buffer.length >= 200) {
        cby_chunks.push(cby_buffer);
        cby_buffer = '';
      }
      return;
    }
    if (cby_buffer) {
      cby_chunks.push(cby_buffer);
      cby_buffer = '';
    }
    cby_chunks.push(cby_block);
  });
  if (cby_buffer) cby_chunks.push(cby_buffer);
  return cby_chunks.filter(function (s) { return s.length >= 10; });
}

function cby_add_doc(cby_name, cby_content) {
  const cby_chunks = cby_split_chunks(cby_content);
  if (!cby_chunks.length) return null;
  const cby_list = cby_read_docs();
  const cby_doc = {
    cby_id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    cby_name: cby_name,
    cby_chunks: cby_chunks,
    cby_size: Buffer.byteLength(String(cby_content), 'utf8'),
    cby_created_at: new Date().toISOString()
  };
  cby_list.unshift(cby_doc);
  cby_write_docs(cby_list);
  return cby_doc;
}

function cby_list_docs() {
  return cby_read_docs().map(function (cby_doc) {
    return {
      cby_id: cby_doc.cby_id,
      cby_name: cby_doc.cby_name,
      cby_chunks: cby_doc.cby_chunks.length,
      cby_size: cby_doc.cby_size,
      cby_created_at: cby_doc.cby_created_at
    };
  });
}

function cby_delete_doc(cby_id) {
  const cby_list = cby_read_docs();
  const cby_next = cby_list.filter(function (cby_doc) { return cby_doc.cby_id !== cby_id; });
  if (cby_next.length === cby_list.length) return false;
  cby_write_docs(cby_next);
  return true;
}

/* 将问题拆成中文二元组与英文/数字单词，用于计算片段相关度 */
function cby_tokens(cby_text) {
  const cby_norm = String(cby_text || '').toLowerCase().replace(/[\s，。！？；：、“”‘’（）()【】\[\].,!?;:"'~`@#$%^&*_+=|\\/<>-]/g, '');
  const cby_set = new Set();
  const cby_cn = cby_norm.match(/[\u4e00-\u9fa5]+/g) || [];
  cby_cn.forEach(function (cby_seq) {
    if (cby_seq.length === 1) cby_set.add(cby_seq);
    for (let i = 0; i < cby_seq.length - 1; i++) cby_set.add(cby_seq.slice(i, i + 2));
  });
  const cby_words = cby_norm.match(/[a-z0-9]{2,}/g) || [];
  cby_words.forEach(function (cby_w) { cby_set.add(cby_w); });
  return Array.from(cby_set);
}

function cby_score_chunk(cby_chunk, cby_question, cby_q_tokens) {
  const cby_norm_chunk = String(cby_chunk).toLowerCase().replace(/\s+/g, '');
  const cby_norm_q = String(cby_question || '').toLowerCase().replace(/\s+/g, '');
  let cby_score = 0;
  if (cby_norm_q && cby_norm_chunk.indexOf(cby_norm_q) >= 0) cby_score += 20;
  cby_q_tokens.forEach(function (cby_t) {
    let cby_hit = 0;
    let cby_pos = cby_norm_chunk.indexOf(cby_t);
    while (cby_pos >= 0 && cby_hit < 3) {
      cby_hit += 1;
      cby_pos = cby_norm_chunk.indexOf(cby_t, cby_pos + cby_t.length);
    }
    cby_score += cby_hit;
  });
  return cby_score;
}

/* 检索与问题最相关的知识库片段 */
function cby_search(cby_question, cby_top_k) {
  const cby_q_tokens = cby_tokens(cby_question);
  if (!cby_q_tokens.length) return [];
  const cby_results = [];
  cby_read_docs().forEach(function (cby_doc) {
    cby_doc.cby_chunks.forEach(function (cby_chunk, cby_index) {
      const cby_score = cby_score_chunk(cby_chunk, cby_question, cby_q_tokens);
      if (cby_score > 0) {
        cby_results.push({
          cby_doc_id: cby_doc.cby_id,
          cby_doc_name: cby_doc.cby_name,
          cby_index: cby_index + 1,
          cby_score: cby_score,
          cby_text: cby_chunk
        });
      }
    });
  });
  cby_results.sort(function (a, b) { return b.cby_score - a.cby_score; });
  return cby_results.slice(0, cby_top_k || 3);
}

module.exports = {
  cby_add_doc,
  cby_list_docs,
  cby_delete_doc,
  cby_search,
  cby_split_chunks
};
