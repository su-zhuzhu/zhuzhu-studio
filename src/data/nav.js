/* zhuzhu studio — 产品线大菜单数据
 * 每条产品线：图标、双语名称/简介、包含的项目 slug（对应 data/projects.js）
 * 想调整产品矩阵：改这个文件即可，导航会自动重排。
 */
export default [
  {
    key: 'GAME', icon: '🎮',
    name: { zh: '游戏', en: 'Games & Live' },
    slugs: ['buy-your-country', 'company-adventure', 'witch-web', 'mxd-tools']
  },
  {
    key: 'SOFTWARE', icon: '🧰',
    name: { zh: '软件', en: 'Handy Tools' },
    slugs: ['hearai', 'live-stream-pet', 'mxd-bar']
  },
  {
    key: 'DEV', icon: '🛠️',
    name: { zh: '开发', en: 'For Developers' },
    slugs: ['tiny-voter', 'git-to-dailyreport']
  }
];
