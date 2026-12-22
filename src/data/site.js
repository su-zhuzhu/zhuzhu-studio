export default {
  base: 'https://zhuzhu.website',

  cookieDomain: '.zhuzhu.website',
  cookieKey: 'zz.lang',
  storageKey: 'zz.lang',

  email: 'mailto:muyu.zhouyu@gmail.com',
  bycPlay: 'https://byc.zhuzhu.website',
  hearaiStatApi: 'https://api.zhuzhu.website/hearai/api/stats/info',
  social: [
    { key: 'tiktok', url: 'https://www.tiktok.com/@superzhuzhu66', langs: ['en', 'zh-Hant'] }, // TODO: 替换为真实 TikTok 链接
    { key: 'x', url: 'https://x.com/zhuzhu_studio', langs: ['en', 'zh-Hant'] },
    { key: 'bilibili', url: 'https://live.bilibili.com/1978986435', langs: ['zh'] },
    { key: 'xiaohongshu', url: 'https://www.xiaohongshu.com/user/profile/678fbd8c000000000d009e0f', langs: ['zh'] },
    { key: 'github', url: 'https://github.com/su-zhuzhu' }
  ],
  footerLinks: [
    { key: 'copyright', url: '#' },
    { key: 'privacy', url: '#' },
    { key: 'bug', url: '#' },
    { key: 'icp', url: '#', zhOnly: true, text: '皖ICP备2025106435号-1' }
  ],
  version: '2026.12.01-1'
};
