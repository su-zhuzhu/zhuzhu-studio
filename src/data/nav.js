/* zhuzhu studio — 产品线大菜单数据
 * 每条产品线：图标、三语名称、包含的项目 slug（对应 data/projects.js）
 * 名称/简介是多语对象 {zh, zhHant, en}，取用走 lib/i18n 的 pick()；
 * 漏写 zhHant 会回退到 zh（简体），不会露出键名。
 * 想调整产品矩阵：改这个文件即可，导航会自动重排。
 */
export default [
  {
    key: 'GAME', icon: '🎮',
    name: { zh: '游戏', zhHant: '遊戲', en: 'Games' },
    slugs: ['buy-your-country', 'company-adventure', 'witch-web', 'mxd-tools']
  },
  {
    key: 'SOFTWARE', icon: '🧰',
    name: { zh: '软件', zhHant: '軟體', en: 'Applications' },
    slugs: ['hearai', 'live-stream-pet', 'mxd-bar']
  },
  {
    key: 'DEV', icon: '🛠️',
    name: { zh: '开发', zhHant: '開發', en: 'Developers' },
    slugs: ['tiny-voter', 'git-to-dailyreport']
  }
];
