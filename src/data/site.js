/* zhuzhu studio — 站点配置（唯一的"链接替换点"）
 *
 * ⚠️ 上线前只需要改这一个文件里的 email 和 social 各链接。
 *    带 TODO 的都是占位符。
 *
 * 版本号：每次让 AI 改版后把 version 加 1，并同步把各 HTML 里的 ?v= 改成一致数字。
 */
export default {
  base: 'https://zhuzhu.website',
  /* 站点切换器的目标域名（网关映射好后改这里即可）；
     键名与 hooks/useLang 的 LANGS[].code 对应 */
  sites: {
    en: 'https://zhuzhu.website',
    zh: 'https://zh.zhuzhu.website',      // TODO: 网关上的简中站域名
    'zh-Hant': 'https://hant.zhuzhu.website' // TODO: 网关上的繁中站域名
  },
  email: 'mailto:muyu.zhouyu@gmail.com', // TODO: 替换为真实邮箱
  bycPlay: 'https://byc.zhuzhu.website', // TODO: Buy Your Country 的手机页游地址（占位）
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
  version: '2026.11.29-20'
};
