export default defineAppConfig({
  pages: [
    'pages/login/index',
    'pages/video-list/index',
    'pages/video-detail/index',
    'pages/history/index',
    'pages/tools/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#fff',
    navigationBarTitleText: '影视播放',
    navigationBarTextStyle: 'black'
  },
  tabBar: {
    list: [
      {
        pagePath: 'pages/video-list/index',
        text: '首页'
      },
      {
        pagePath: 'pages/history/index',
        text: '历史'
      },
      {
        pagePath: 'pages/tools/index',
        text: '工具'
      }
    ]
  }
});