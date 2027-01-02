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
    var acc = JSON.parse(raw), logs = [];
    function ok(o){return o&&(o.code===0||o.code===1000||o.success===true);}
    function pick(list,re,not){return (list||[]).filter(function(t){return re.test(t.taskDesc||"")&&(!not||!not.test(t.taskDesc||""));})[0];}
    function reward(t){return (t.rewardInfos||[]).map(function(x){return x.amount+({2:"咸豆",9:"冒泡",3:"热力"}[x.type]||"");}).join("+");}
    function tasks(cb){call("get","/task/sgxh-task/taskList",acc,null,function(e,o){cb(ok(o)&&Array.isArray(o.data)?o.data:null);});}
    function progress(type,n,done){var i=0;function step(){if(i>=n)return done();i++;call("post","/task/sgxh-task/updateTaskProgress",acc,{operateType:type,gameId:2},function(){setTimeout(step,500);});}step();}
    function likes(done){
      tasks(function(list){var t=pick(list,/点赞/,/获赞/);if(!t){logs.push("点赞：无任务");return done();}
        var need=Math.max(0,(Number(t.targetProgressValue)||5)-(Number(t.currentProgressValue)||0));
        if(!need){logs.push("点赞：已完成 "+t.currentProgressValue+"/"+t.targetProgressValue);return done();}
        call("post","/postings/list/v2",acc,{page:1,gameId:2,pageSize:20,labelId:1,type:1},function(e,o){
          var ids=[];((o&&o.data)||[]).forEach(function(x){var pi=x&&x.postListVO&&x.postListVO.postListInfo;if(pi&&pi.id&&!pi.ifLike)ids.push(pi.id);});
          var i=0,doneCount=0;function step(){if(doneCount>=need||i>=ids.length){logs.push("点赞：+"+doneCount+"，需 "+need);return done();}
            call("post","/postings/sgxh/post/upvote",acc,{postId:ids[i++],isUpvote:1,gameId:2},function(e2,o2){if(ok(o2))doneCount++;setTimeout(step,500);});}step();
        });});
    }
    function claim(done){
      tasks(function(list){if(!list){logs.push("领取：任务读取失败");return done();}
        var wanted=[pick(list,/点赞/,/获赞/),pick(list,/浏览/),pick(list,/分享/)].filter(function(t){return t&&Number(t.progressStatus)===1&&t.taskProgressId;});
        var i=0,got=[];function step(){if(i>=wanted.length){logs.push("领取到："+(got.join("、")||"暂无可领"));return done();}
          var t=wanted[i++];call("post","/task/sgxh-task/getReward",acc,{taskProgressId:t.taskProgressId},function(e,o){if(ok(o))got.push(t.taskDesc+"("+reward(t)+")");else logs.push("领取失败："+t.taskDesc);setTimeout(step,500);});}step();
      });
    }
    call("get","/user/sign/home?gameId=2",acc,null,function(e1,before){
      var b=summarize(before);
      call("post","/user/sign/checkin",acc,{gameId:2},function(e2,res){
        progress(2,1,function(){logs.push("分享：已上报");
          progress(1,3,function(){logs.push("浏览：已上报3次");
            likes(function(){claim(function(){
              call("get","/user/sign/home?gameId=2",acc,null,function(e3,after){
                var detail=logs.join("\n")+"\n签到前："+b+"\n签到后："+summarize(after);
                console.log("[三国杀社区签到]\n"+detail);
                $notification.post("三国杀社区签到",ok(res)?"完成":"签到结果待确认",detail);$done();
              });
            });});
          });
        });
      });
    });
  }
}
