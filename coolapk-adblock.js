// 酷安广告清理 by BecOrs
// 推广卡在 detail 响应的 data.detailSponsorCard，回复广告是 replyList 里
// entityTemplate 带 Sponsor 的行。
let body = $response.body;
try {
  let obj = JSON.parse(body);
  let changed = false;
  const isSponsor = (it) => it && typeof it === "object" && /sponsor/i.test(String(it.entityTemplate || it.entityType || ""));
  const dropNoId = (rows) => {
    if (!Array.isArray(rows)) return rows;
    const kept = rows.filter((it) => !isSponsor(it));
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
