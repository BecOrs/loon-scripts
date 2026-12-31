# BecOrs 的 Loon 插件

自用 Loon 插件，由 BecOrs 编写维护。远程插件添加后自动更新，脚本无需手动维护。

## 插件列表

| 插件 | 说明 | 安装 |
| --- | --- | --- |
| 酷安广告清理 | 移除帖子详情页「酷安专属优惠」推广卡与回复列表广告楼层 | [远程插件](https://raw.githubusercontent.com/BecOrs/loon-scripts/main/coolapk-adblock.plugin) |
| 中国联通签到 | 每日 8:10 自动签到，修复 daySign 空参数被拒 | [远程插件](https://raw.githubusercontent.com/BecOrs/loon-scripts/main/unicom-sign-fixed.plugin) |

## 使用方法

1. 安装并信任 Loon 的 MITM 证书，开启 HTTPS 解密。
2. 在 Loon「插件」里添加远程插件，链接填上表对应地址。
3. 启用插件，强退对应 App 后重新打开。
4. 广告或签到仍异常时，先清 App 缓存再看；插件更新靠远程链接自动拉取，刷新插件即可拿到新版。

## 说明

- 酷安广告清理：只处理详情与回复接口的推广卡，正常楼层不删。
- 中国联通签到：需配合原净化插件抓取签到凭证，凭证存在本地，不上传；原插件的「启用每日自动签到」请关掉，避免重复签到。
- 插件失效多半是 App 接口改了，更新脚本后远程插件自动生效。
