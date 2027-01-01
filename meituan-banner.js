(function(){try{var j=JSON.parse($response.body);var DROP=/banner|secondFloor|skin|operation|activityCard|festival/i;var WORD=/新年|奶茶|双旦|狂欢季|塔斯汀|好物限时抢/;
function txt(o){return [o.title,o.name,o.text,o.desc,o.subTitle].filter(Boolean).join(" ")}
function clean(v,d){if(d>12)return v;if(Array.isArray(v))return v.filter(function(i){return !(i&&typeof i==="object"&&WORD.test(txt(i)))}).map(function(i){return clean(i,d+1)});if(v&&typeof v==="object"){var r={};Object.keys(v).forEach(function(k){if(DROP.test(k))return;r[k]=clean(v[k],d+1)});return r}return v}
$done({body:JSON.stringify(clean(j,0))})}catch(e){$done({})}})();
