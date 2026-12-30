// 酷安详情页广告清理 by Muse 2026-12-30 正式版 v2
// 依据抓包实测：推广卡在 data.detailSponsorCard（iconListCard），直接删除该字段。
let body = $response.body;
try {
  let obj = JSON.parse(body);
  let changed = false;
  const hasId = (it) => it && typeof it === "object" && it.id !== undefined && it.id !== null && it.id !== false;
  const dropNoId = (rows) => {
    if (!Array.isArray(rows)) return rows;
    const kept = rows.filter(hasId);
    if (kept.length !== rows.length) changed = true;
    return kept;
  };
  if (obj && typeof obj === "object") {
    if (Array.isArray(obj.data)) {
      obj.data = dropNoId(obj.data);
    } else if (obj.data && typeof obj.data === "object") {
      for (const key of ["detailSponsorCard", "hotSponsorCard", "include_goods", "include_goods_ids"]) {
        if (obj.data[key] !== undefined) { delete obj.data[key]; changed = true; }
      }
      if (obj.data.replyRows) obj.data.replyRows = dropNoId(obj.data.replyRows);
      if (obj.data.hotReplyRows) obj.data.hotReplyRows = dropNoId(obj.data.hotReplyRows);
      if (obj.data.topReplyRows) obj.data.topReplyRows = dropNoId(obj.data.topReplyRows);
    }
  }
  $done(changed ? { body: JSON.stringify(obj) } : {});
} catch (e) { $done({}); }
