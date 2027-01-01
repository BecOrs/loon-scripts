// 中国联通净化（简版） by BecOrs
// 固定隐藏首页与我的页推广，无开关。纯广告接口清空，配置接口过滤推广项。
(function () {
  var url = ($request && $request.url) || "";
  var body = $response && $response.body;
  if (!body) { $done({}); return; }
  if (/(homejingxuan12)\/index\.html/i.test(url) && body.indexOf("<html") !== -1) {
    var hide = ["附近", "闪送", "套餐升级", "新装宽带", "领副卡", "我的设备", "我的钱包", "借钱", "爆款套餐", "特惠套餐", "宽带办理", "宽带升级", "腾讯王卡", "领热门会员", "享数码好物", "手机特惠", "至高享千元", "抽好礼", "1元1GB", "购机享优惠", "限时领取", "新办副卡", "您的套餐可变更", "您的流量可升级", "领会员", "幸运号", "专属优惠", "办理副卡", "领一年会员"];
    var inject = "<script>(function(){var H=" + JSON.stringify(hide) + ";function sweep(){document.querySelectorAll('div,section,li,a').forEach(function(el){var tx=(el.innerText||'').trim();if(!tx||tx.length>40)return;for(var i=0;i<H.length;i++){if(tx.indexOf(H[i])!==-1){var card=el;for(var j=0;j<2&&card.parentElement;j++){if(card.parentElement.innerText&&card.parentElement.innerText.length<100)card=card.parentElement;else break;}card.style.display='none';break;}}});}sweep();new MutationObserver(sweep).observe(document.documentElement,{childList:true,subtree:true});setInterval(sweep,800);})();<\/script>";
    $done({ body: body.replace(/<\/body>/i, inject + "</body>") });
    return;
  }

  var PURE_AD = /(copywritingAdvertisement|homePopUpActivityNew|queryPopInfo|query517Active|queryIndexExclusiveOffers|queryOMO|queryIndexWaterfall|topAdGet|searchScrollWord|myRecommend|myColorfulRingtone|getServiceHomeMarketingBits|getDeviceInfo|myWallet|precisionKeyAndActivity)/i;
  var HIDE_WORDS = ["附近闪送", "购物频道", "底部推荐", "我的设备", "设备卡片", "到期积分", "我的钱包", "钱包卡片", "推广图标", "精选推荐", "为你推荐", "套餐升级", "新装宽带", "领副卡", "爆款套餐", "特惠套餐", "宽带办理", "宽带升级", "腾讯王卡", "领热门会员", "享数码好物", "手机特惠", "至高享千元", "抽好礼", "1元1GB", "借钱", "话费优惠", "话费立减", "购机享优惠", "限时领取", "新办副卡"];
  var DROP_KEY = /(advert|popup|popUp|banner|promotion|waterfall|exclusiveOffer|marketingBit|smartAd)/i;

  function isObj(v) { return v && typeof v === "object" && !Array.isArray(v); }

  function itemText(o) {
    if (!isObj(o)) return "";
    var parts = [];
    ["title", "name", "text", "label", "desc", "description", "floorName", "moduleName", "cardName"].forEach(function (k) {
      if (typeof o[k] === "string") parts.push(o[k]);
    });
    return parts.join(" ");
  }

  function shouldHide(o) {
    var t = itemText(o);
    if (!t) return false;
    for (var i = 0; i < HIDE_WORDS.length; i++) {
      if (t.indexOf(HIDE_WORDS[i]) !== -1) return true;
    }
    return false;
  }

  function clean(v, depth) {
    if (depth > 12 || v === null || typeof v !== "object") return v;
    if (Array.isArray(v)) {
      var out = [];
      v.forEach(function (item) {
        if (isObj(item) && shouldHide(item)) return;
        out.push(clean(item, depth + 1));
      });
      return out;
    }
    var res = {};
    Object.keys(v).forEach(function (k) {
      if (DROP_KEY.test(k)) return;
      res[k] = clean(v[k], depth + 1);
    });
    return res;
  }

  try {
    var json = JSON.parse(body);
    if (PURE_AD.test(url)) {
      if (isObj(json)) {
        ["data", "result", "list", "items", "content"].forEach(function (k) {
          if (Array.isArray(json[k])) json[k] = [];
          else if (isObj(json[k])) json[k] = {};
        });
      } else if (Array.isArray(json)) {
        json = [];
      }
      $done({ body: JSON.stringify(json) });
      return;
    }
    var data = isObj(json) && isObj(json.data) ? json.data : json;
    if (isObj(data)) {
      if (/queryCfig/i.test(url)) {
        json.cacheTime = "0";
        data.pageListItem=null; data.signUrl=""; data.signImg=""; data.signedImg=""; data.materialId=""; data.kaiPingShowFlag = "0"; data.blackBarOpenFlag = false; data.badgeText = "";
        data.indexHeadTabOpenFlag = false;
        if (isObj(data.indexHeadTab)) {
          data.indexHeadTab.img = "";
          if (Array.isArray(data.indexHeadTab.tabCfgArray)) data.indexHeadTab.tabCfgArray = data.indexHeadTab.tabCfgArray.filter(function (i) { return i.title === "首页"; });
        }
        data.indexSelectedTabOpenFlag = false;
        if (isObj(data.indexSelectedTab)) data.indexSelectedTab.tabCfgArray = [];
        data.myDeviceSwitchFlag = "0"; data.myDeviceProgramUrls = "";
      }
      if (/navHome/i.test(url) && Array.isArray(data.homeTopMenuItems)) {
        data.homeTopMenuItems = data.homeTopMenuItems.filter(function (i) {
          return !/附近|闪送/.test(i.menuName || i.name || "");
        });
      }
      if (/aggregateFloor/i.test(url)) {
        ["aggregateFloorMore", "browsingHistory", "cornerMarkData"].forEach(function (k) { if (k in data) data[k] = null; });
      }
      if (/myPoints/i.test(url)) { data.goodsList = []; data.myPointsShowFlag = 0; data.myPointsRedShowFlag = 0; }
    }
    $done({ body: JSON.stringify(clean(json, 0)) });
  } catch (e) {
    $done({});
  }
})();
