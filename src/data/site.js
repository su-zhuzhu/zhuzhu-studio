/* zhuzhu studio — 站点配置（唯一的"链接替换点"）
 *
 * ⚠️ 上线前只需要改这一个文件里的 email 和 social 各链接。
 *    带 TODO 的都是占位符。
 *
 * 版本号：每次让 AI 改版后把 version 加 1，并同步把各 HTML 里的 ?v= 改成一致数字。
 *
 * 多语言不再分域名/分路径：语言由"浏览器语言 + 用户手动切换（记住）"在运行时决定，
 * 所以这里没有语言维度的域名表，整站就一个域名、一份 dist。
 */
export default {
  base: 'https://zhuzhu.website',

  /* 语言偏好记住的域：写在根域上，www 与裸域（会 301 到裸域）共用同一个选择。
     主机名不是它的子域时（本地 localhost）自动退回主机名自己的 cookie。 */
  cookieDomain: '.zhuzhu.website',
  cookieKey: 'zz.lang',
  storageKey: 'zz.lang', // cookie 写不进（file://、隐私模式）时的兜底

  email: 'mailto:muyu.zhouyu@gmail.com', // TODO: 替换为真实邮箱
  bycPlay: 'https://byc.zhuzhu.website', // Buy Your Country 的手机页游地址（那个子域是游戏本体，不放本 SPA）
  social: [
    { key: 'github', url: 'https://github.com/su-zhuzhu' },
    { key: 'x', url: 'https://x.com/TODO-zhuzhu' },
    { key: 'discord', url: 'https://discord.gg/TODO' },
    { key: 'bilibili', url: 'https://space.bilibili.com/TODO' }
  ],
  /* 页脚底部一行。文字走词典 footer.<key>，zhOnly: true 的只在中文站显示；
     icp 显示的是备案号本身（属于数据不是文案），所以放在 text 里 */
  footerLinks: [
    { key: 'copyright', url: '#' },
    { key: 'privacy', url: '#' },
    { key: 'bug', url: '#' },
    { key: 'icp', url: '#', zhOnly: true, text: '皖ICP备2025106435号-1' }
  ],
  version: '2026.12.01-1'
};
