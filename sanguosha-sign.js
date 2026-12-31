// 三国杀社区签到：打开小程序自动抓登录态，每天 8:10 签到
// 作者：BecOrs
var KEY = "sgx_xianhua_token_v1";
function headers(acc) { return { "App-Code": String(acc.appCode || "2"), "Authorization": "Bearer " + acc.token, "Content-Type": "application/json" }; }
function post(path, acc, body, cb) {
  $httpClient.post({ url: "https://api-xh.sanguosha.cn" + path, headers: headers(acc), body: JSON.stringify(body || { gameId: 2 }), timeout: 15000, node: "DIRECT" }, function (e, r, d) { cb(e, d); });
}
if (typeof $request !== "undefined" && $request && $request.headers) {
  var auth = "";
  Object.keys($request.headers).forEach(function (k) { if (k.toLowerCase() === "authorization") auth = $request.headers[k]; });
  var token = String(auth).replace(/^Bearer\s+/i, "");
  if (token) {
    var old = $persistentStore.read(KEY);
    var isNew = !old || JSON.parse(old).token !== token;
    $persistentStore.write(JSON.stringify({ token: token, appCode: "2", ts: Date.now() }), KEY);
    if (isNew) $notification.post("三国杀社区签到", "登录态已保存", "每天 8:10 自动签到");
  }
  $done({});
} else {
  var raw = $persistentStore.read(KEY);
  if (!raw) { $notification.post("三国杀社区签到", "还没登录态", "打开一次三国杀小程序即可"); $done(); }
  else {
    var acc = JSON.parse(raw);
    post("/user/sign/checkin", acc, { gameId: 2 }, function (e, d) {
      var msg = e ? String(e) : String(d || "").slice(0, 120);
      console.log("[三国杀社区签到] " + msg);
      $notification.post("三国杀社区签到", e ? "失败" : "完成", msg);
      $done();
    });
  }
}
