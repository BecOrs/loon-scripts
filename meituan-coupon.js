// 美团领券 by BecOrs
// 抓取 drawCoupon 请求存本地，每天定时重放领券。
const KEY = "meituan_coupon_req";
if (typeof $request !== "undefined" && $request.url) {
  const data = { url: $request.url, headers: $request.headers, body: $request.body || "" };
  const old = $persistentStore.read(KEY);
  $persistentStore.write(JSON.stringify(data), KEY);
  if (!old) $notification.post("美团领券", "凭证已保存", "每天自动领券");
  $done({});
} else {
  const s = $persistentStore.read(KEY);
  if (!s) {
    $notification.post("美团领券", "尚未获取凭证", "打开美团进入领券页领一次即可");
    $done();
  } else {
    const o = JSON.parse(s);
    $httpClient.post({ url: o.url, headers: o.headers, body: o.body, node: "DIRECT" }, (err, resp, data) => {
      if (err) {
        $notification.post("美团领券", "领券失败", String(err));
      } else {
        let msg = "状态 " + resp.status;
        try {
          const j = JSON.parse(data);
          msg = j.msg || j.message || (j.code === 0 || j.success ? "领券成功" : JSON.stringify(j).slice(0, 80));
        } catch (e) {}
        var detail = "领取到：" + msg + "\n领券前：待领取\n领券后：" + msg;
        console.log("[美团领券]\n" + detail);
        $notification.post("美团领券", msg, detail);
      }
      $done();
    });
  }
}
