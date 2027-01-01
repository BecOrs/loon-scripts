# BecOrs 的 Loon 插件


## 插件列表

### 1. 酷安广告清理

移除帖子详情页「酷安专属优惠」推广卡与回复列表广告楼层，只处理推广卡，正常楼层不删。

- [一键安装](https://www.nsloon.com/openloon/import?plugin=https://raw.githubusercontent.com/BecOrs/loon-scripts/main/coolapk-adblock.plugin)
- 复制链接：`https://raw.githubusercontent.com/BecOrs/loon-scripts/main/coolapk-adblock.plugin`

### 2. 中国联通签到

每日 8:10 自动签到，自带凭证抓取，首次打开联通 App 进入签到页即可存凭证，凭证存在本地，不上传。

- [一键安装](https://www.nsloon.com/openloon/import?plugin=https://raw.githubusercontent.com/BecOrs/loon-scripts/main/unicom-sign.plugin)
- 复制链接：`https://raw.githubusercontent.com/BecOrs/loon-scripts/main/unicom-sign.plugin`

### 3. 美团领券

每日 8:05 自动领券，自带凭证抓取，首次打开美团进入领券页领一次即可，凭证存在本地，不上传。

- [一键安装](https://www.nsloon.com/openloon/import?plugin=https://raw.githubusercontent.com/BecOrs/loon-scripts/main/meituan-coupon.plugin)
- 复制链接：`https://raw.githubusercontent.com/BecOrs/loon-scripts/main/meituan-coupon.plugin`

### 4. 拼多多打卡

每日 8:20 自动打卡，自带凭证抓取，首次手动打卡一次即可，凭证存在本地，不上传。

- [一键安装](https://www.nsloon.com/openloon/import?plugin=https://raw.githubusercontent.com/BecOrs/loon-scripts/main/pdd-sign.plugin)
- 复制链接：`https://raw.githubusercontent.com/BecOrs/loon-scripts/main/pdd-sign.plugin`

### 5. 三国杀社区签到

每日 8:10 自动签到，自带登录态抓取，首次打开三国杀小程序即可，凭证存在本地，不上传。

- [一键安装](https://www.nsloon.com/openloon/import?plugin=https://raw.githubusercontent.com/BecOrs/loon-scripts/main/sanguosha-sign.plugin)
- 复制链接：`https://raw.githubusercontent.com/BecOrs/loon-scripts/main/sanguosha-sign.plugin`

### 6. 美团外卖横幅覆盖

去掉首页运营横幅和神抢手，保留极速送达，配合杏九美团外卖去广告使用。装好后强退美团外卖再进首页。

- [一键安装](https://www.nsloon.com/openloon/import?plugin=https://raw.githubusercontent.com/BecOrs/loon-scripts/main/meituan-banner.plugin)
- 复制链接：`https://raw.githubusercontent.com/BecOrs/loon-scripts/main/meituan-banner.plugin`

## 使用方法

1. 安装并信任 Loon 的 MITM 证书，开启 HTTPS 解密。
2. 点一键安装，或复制链接到 Loon「插件」里添加远程插件。
3. 启用插件，强退对应 App 后重新打开。
4. 广告或签到仍异常时，先清 App 缓存再看；插件更新靠远程链接自动拉取，刷新插件即可拿到新版。

## 说明

- 插件失效多半是 App 接口改了，更新脚本后远程插件自动生效。
- 有问题欢迎提 Issue。

## 许可证

MIT，见 LICENSE。
