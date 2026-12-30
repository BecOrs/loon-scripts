// 酷安广告清理 by BecOrs
// 推广卡在 detail 响应的 data.detailSponsorCard，回复广告是 replyList 里
// 无 id 的 feedDetailReplySponsorCard 行。开关在插件 Argument 里勾选。
const args = (typeof $argument === "object" && $argument) || {};
const detailAd = args.detail_ad !== false && args.detail_ad !== "false";
const replyAd = args.reply_ad !== false && args.reply_ad !== "false";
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
      if (replyAd) obj.data = dropNoId(obj.data);
    } else if (obj.data && typeof obj.data === "object") {
      if (detailAd) {
        for (const key of ["detailSponsorCard", "hotSponsorCard", "include_goods", "include_goods_ids"]) {
          if (obj.data[key] !== undefined) { delete obj.data[key]; changed = true; }
        }
      }
      if (replyAd) {
        if (obj.data.replyRows) obj.data.replyRows = dropNoId(obj.data.replyRows);
        if (obj.data.hotReplyRows) obj.data.hotReplyRows = dropNoId(obj.data.hotReplyRows);
        if (obj.data.topReplyRows) obj.data.topReplyRows = dropNoId(obj.data.topReplyRows);
      }
    }
  }
  $done(changed ? { body: JSON.stringify(obj) } : {});
} catch (e) { $done({}); }
