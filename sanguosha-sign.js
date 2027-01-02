// 三国杀社区签到：打开小程序自动抓登录态，每天 8:10 签到
// 作者：BecOrs
var KEY = "sgx_xianhua_token_v1";
function headers(acc) { return { "App-Code": String(acc.appCode || "2"), "Authorization": "Bearer " + acc.token, "Content-Type": "application/json" }; }
function call(method, path, acc, body, cb) {
  var opt = { url: "https://api-xh.sanguosha.cn" + path, headers: headers(acc), timeout: 15000, node: "DIRECT" };
  if (body) opt.body = JSON.stringify(body);
  $httpClient[method](opt, function (e, r, d) { var o = null; try { o = JSON.parse(d); } catch (x) {} cb(e, o, d); });
}
function summarize(o) {
  if (!o || !o.data) return "无数据";
  var d = o.data, parts = [];
  if (d.continuousDays != null) parts.push("连签 " + d.continuousDays + " 天");
  if (d.totalDays != null) parts.push("累计 " + d.totalDays + " 天");
  if (d.todaySigned != null) parts.push(d.todaySigned ? "今日已签" : "今日未签");
  if (d.signed != null) parts.push(d.signed ? "已签" : "未签");
  if (d.points != null) parts.push("积分 " + d.points);
  if (d.rewards) parts.push("奖励 " + JSON.stringify(d.rewards).slice(0, 80));
  return parts.length ? parts.join("｜") : JSON.stringify(d).slice(0, 120);
}
if (typeof $request !== "undefined" && $request && $request.headers) {
  var auth = "";
  Object.keys($request.headers).forEach(function (k) { if (k.toLowerCase() === "authorization") auth = $request.headers[k]; });
  var token = String(auth).replace(/^Bearer\s+/i, "");
  if (token) {
    var old = $persistentStore.read(KEY);
    var isNew = !old;
    $persistentStore.write(JSON.stringify({ token: token, appCode: "2", ts: Date.now() }), KEY);
    if (isNew) $notification.post("三国杀社区签到", "登录态已保存", "每天 8:10 自动签到");
  }
  $done({});
} else {
  var raw = $persistentStore.read(KEY);
  if (!raw) { $notification.post("三国杀社区签到", "还没登录态", "打开一次三国杀小程序即可"); $done(); }
  else {
    var acc = JSON.parse(raw);
    call("get", "/user/sign/home?gameId=2", acc, null, function (e1, before) {
      var b = summarize(before);
      call("post", "/user/sign/checkin", acc, { gameId: 2 }, function (e2, res, raw2) {
        call("get", "/user/sign/home?gameId=2", acc, null, function (e3, after) {
          var a = summarize(after);
          var ok = res && res.success;
          call("post","/task/sgxh-task/updateTaskProgress",acc,{operateType:2,gameId:2},function(){call("post","/task/sgxh-task/updateTaskProgress",acc,{operateType:1,gameId:2},function(){call("get","/task/sgxh-task/taskList",acc,null,function(e4,tasks){var claim=[];try{(tasks.data||[]).forEach(function(t){if(Number(t.progressStatus)===1&&t.taskProgressId)claim.push(t.taskDesc+"("+(t.rewardInfos||[]).map(function(x){return x.amount+({2:"咸豆",9:"冒泡",3:"热力"}[x.type]||"")}).join("+")+")")})}catch(x){} var detail="领取到："+(claim.join("、")||"签到奖励")+"\n签到前："+b+"\n签到后："+a; console.log("[三国杀社区签到]\n"+detail); $notification.post("三国杀社区签到","完成",detail); $done();})})}); return;
          console.log("[三国杀社区签到]\n" + detail);
          $notification.post("三国杀社区签到", ok ? "签到成功" : "签到完成", detail);
          $done();
        });
      });
    });
  }
}
